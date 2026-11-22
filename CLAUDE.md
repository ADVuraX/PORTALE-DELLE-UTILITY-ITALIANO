# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Cos'è

**Utility Italia** (https://utilityitalia.it, repo `portale-utility-italiano`): fabbrica di micro-tool SEO-first (calcolatori, generatori, convertitori, validatori) in italiano. Ogni tool è una URL statica indicizzabile a sé — **niente SPA, niente fallback client-side**. Sito multi-pagina servito da Cloudflare Workers static assets.

## Comandi

```bash
npm install
npm run build    # node scripts/build.mjs — genera public/ dai config in content/ (valida il contratto)
npm run dev      # build + npx wrangler dev — anteprima locale http://localhost:8787
npm run deploy   # build + npx wrangler deploy
npm run fonts    # (una tantum) scarica e self-hosta i font in public/assets/fonts/
npm run og       # (locale, serve Chrome) PNG 1200×630 di anteprima per ogni pagina in public/assets/og/
npm run luoghi   # (rete) rigenera luoghi-catastali.js da ISTAT: comuni attivi e Stati esteri con codice catastale
npm run foi      # (rete, ogni mese) aggiunge a istat-foi.js l'ultimo indice FOI pubblicato dall'ISTAT
npm run favicon  # (una tantum) favicon.ico e apple-touch-icon.png dalla geometria di favicon.svg
npm test         # node --test: calcoli fiscali vs riferimento indipendente, strumenti, esempi pubblicati
npm run verifica:link   # (rete) ogni URL citato nei contenuti deve rispondere
```

`dev` e `deploy` eseguono sempre `build` prima, quindi `public/` è sempre rigenerato. **Prima di ogni
pubblicazione: `npm test`, `npm run build`, `npm run verifica:link`.**

## Architettura (big picture)

Pipeline **generatore statico** (Fase 1 completata, luglio 2026):

```
content/site.json + content/tools/{slug}.json   ← FONTE DI VERITÀ (non serviti)
        │  npm run build → scripts/build.mjs (valida + template)
        ▼
public/{slug}/index.html        ← pagina tool     (19)
public/{cluster}/index.html     ← pagina area     (4: calcolatori, convertitori, generatori, validatori)
public/{pagina}/index.html      ← pagine istituzionali (6, da content/pagine/*.json)
public/index.html + sitemap.xml ← home + sitemap (+ robots.txt, ads.txt generati)
                                  GENERATI (servono da Cloudflare)
```

- **Hosting/deploy**: `wrangler.toml` → `[assets] directory = "./public"`. La struttura di cartelle **È** la struttura degli URL. Gli URL dei tool sono **piatti**: `public/{slug}/index.html` → `/{slug}/`. Le aree stanno allo stesso livello ma al plurale (`/convertitori/` vs `/convertitore-peso/`), quindi non collidono mai — `validate.mjs` fallisce la build se qualcuno crea un tool con lo slug di un'area.
- **Tre livelli di URL**: home → `/{cluster}/` → `/{slug}/`. Le pagine area sono hub interni reali (elenco completo + intro SEO + FAQ di categoria + JSON-LD `CollectionPage`), non redirect. Il loro contenuto sta in `content/site.json` sotto `clusters.{key}` (`label`, `hint`, `h1`, `seo`, `intro` ≥120 parole, `faq` ≥3): la build fallisce se manca.
- **Fonte di verità**: `content/tools/{slug}.json` (un file per tool) + `content/site.json`. **Mai** editare a mano `public/{slug}/`, `public/{cluster}/`, `public/index.html`, `public/sitemap.xml`: sono generati e sovrascritti a ogni build.
- **Generatore**: `scripts/build.mjs` orchestra; `scripts/lib/validate.mjs` applica il contratto (`docs/tool-config-schema.md`) e **fallisce la build** se violato (min parole, ≥2 esempi/≥4 faq, ≥3 related, title/keyword uniche, ecc.); `scripts/lib/template.mjs` emette l'HTML. I `relatedTools` non ancora costruiti → card disabilitate (nessun 404), diventano link da soli quando il tool viene creato.
- **Interattività**: contenuto testuale tutto nell'HTML (per SEO); `public/assets/js/runtime.js` (condiviso) legge un blocco inline `<script data-tool-config>` e collega form → calcolatore → output. Ogni calcolatore `public/assets/js/calculators/{script}.js` è una funzione pura che si registra con `registerCalculator("{logicId}", fn)`.
- **Addizionale regionale**: tutte le 21 tabelle 2026 dal portale MEF (data di pubblicazione per regione in `fisco-2026.js`), con `unicaFino`, `esenzioneFino`, `detrazioni`, `detrazioneOltre`. Dovuta solo se l'IRPEF netta (dopo cuneo) è > 0. Le tabelle regionali escono fra gennaio e giugno: ricontrollarle ogni mese fino a giugno.
- **Dati normativi versionati**: costanti fiscali in `public/assets/js/data/{topic}-{anno}.js` (es. `fisco-2026.js` → `globalThis.FISCO["2026"]`), caricate in pagina via il campo config `tool.data: ["..."]` prima del calcolatore. **Un cambio di legge = questo solo file.** Fonti nei commenti in testa. I calcolatori leggono da qui, non hardcodano i valori.
- **Bilancio "dal lordo al netto"**: campo config `tool.breakdown` (righe con `kind` gross/out/in/total) → il runtime rende un ledger con entrate (+) e uscite (−). Voci non ancora pronte: `"provisional": true` → mostrate come "in arrivo". `tool.extras` = righe aggiuntive (es. aliquota). Vedi `docs/tool-config-schema.md`.
- **Documentazione fonti**: ogni calcolo fiscale nasce da un brief `docs/research/{slug}-brief.md` (l'utente ricerca da fonti ufficiali, Claude codifica). Il calcolo di `stipendio-netto` è verificato 2026 contro calcolatori pubblici; blocco `fonti` con link ufficiali. Addizionale regionale inclusa (tabelle MEF 2026).
- **Ricerca**: `public/assets/js/search.js`, condiviso da home e pagine area. Filtra il DOM già presente, non fa fetch. Contratto: `[data-search-input]`, `[data-search-scope]`, `[data-search-list]`, `li[data-search]`, `[data-search-count]`, `[data-search-empty]`. Il testo indicizzato (`data-search`) è generato da `searchIndex()` in `template.mjs` e normalizzato senza accenti; termini multipli in AND. `/` mette il fuoco, Invio su risultato unico apre il tool.
- **Troncamento della home**: ogni area mostra ~5,6 righe (`.cat-list.is-clip`), le altre sono **nascoste dalla maschera CSS, non dal DOM** — restano indicizzabili e la ricerca le riporta a galla (`body[data-searching="true"]` toglie clip e sfocatura). Soglia in `template.mjs` → `CLIP_OVER`; l'altezza dipende da `--row-h`, quindi le righe d'indice devono restare ad altezza fissa.
- **SEO**: ogni pagina tool ha 3 blocchi JSON-LD (SoftwareApplication + FAQPage + BreadcrumbList a 3 livelli); ogni pagina area ne ha 3 (CollectionPage con ItemList + BreadcrumbList + FAQPage); la home ha WebSite + ItemList. OpenGraph e canonical ovunque; `og:image` = `public/assets/og/{slug}.png` (o `home.png` per la home e come ripiego), generate da `scripts/og.mjs` con Chrome headless e committate: la build di Cloudflare le collega soltanto.
- **Design**: `public/assets/css/tokens.css`. Identità **"editoriale asimmetrica"**: carta calda + inchiostro bruno, un solo accento (petrolio `#0B5560`) riservato ai numeri-risultato e alle azioni; Fraunces per i titoli, IBM Plex Sans per il testo, IBM Plex Mono per numeri ed etichette. Tre regole: **niente centrato** (colonne 7/5 e 4/8, mai `text-align:center`), **filetti hairline al posto delle ombre**, **angoli tagliati** (`.notch`) solo su card risultato e bottone Esplora. Font **self-hosted** in `public/assets/fonts/` via `npm run fonts`; `public/assets/css/fonts.css` generato.

Migrazione a Next.js rimandata oltre ~50 tool (i config JSON e i calcolatori restano identici).

## Metodo di verifica (obbligatorio per ogni contenuto)

Il sito tratta denaro e dati personali: ogni testo e ogni calcolo passa dai 4 livelli di
`docs/verifica/metodo.md`. In pratica:
- **Fatti**: ogni affermazione verificabile ha ≥1 fonte primaria (GU/Normattiva, AdE, INPS, MEF, ISTAT,
  COVIP, BIPM, NIST, IETF, ISO, W3C, BCE, policy Google) annotata in `docs/verifica/registro-*.md`.
  Un'affermazione non verificabile si **toglie**, non si ammorbidisce; le ipotesi del modello si dichiarano.
- **Calcoli**: `tests/fiscale.test.mjs` confronta i calcolatori con un'implementazione indipendente (regioni
  come formule esplicite) su ~7.500 casi; `tests/esempi.test.mjs` ricalcola ogni esempio con
  `verifica: { input, campo, atteso | testo }` e controlla che il testo riporti il valore. Ogni bug → test di regressione.
- **Testi**: `scripts/lib/qualita.mjs` (in build) blocca frasi fatte, promesse di ufficialità/garanzia,
  punti esclamativi, spiegazioni simili fra pagine (Jaccard > 0,15), FAQ duplicate, strumenti senza fonte
  primaria (fiscali: ≥2), spiegazioni sotto 600 parole (fiscali) o 180 (altri).
- Voce: tecnico trasparente e spiegato, al "tu", nessun parere personale.

## Pagine istituzionali e annunci

- `content/pagine/{slug}.json`: privacy, cookie, note-legali, metodologia, chi-siamo, contatti. Testo con
  mini-markup (`[testo](url)`, `**grassetto**`, segnaposto `{{brand}} {{dominio}} {{titolare}} {{email}}`).
  Una sezione con `condizione: "annunci" | "analytics" | "!annunci"` compare solo se il servizio è
  configurato: l'informativa descrive ciò che il sito fa davvero.
- `site.json` → `titolare` (persona fisica, nome solo nelle pagine legali), `annunci` (`client`, `attivi`,
  `mostraSegnaposto`, `slot`), `analytics.cloudflareToken`. Checklist di pubblicazione in
  `docs/verifica/report-2026-10.md`.
- Annunci conformi AdSense: **un solo** rail sticky (destro, solo desktop ≥1480px, 160px), due unità in fondo,
  nessun contenitore mobile fatto in casa (l'anchor in basso è il formato ufficiale, si attiva in console).
  CMP = Google "Privacy e messaggi" (TCF), nessun banner scritto a mano. Link «Preferenze cookie» nel piede.

## Gotcha di deploy

Se Wrangler/Git vengono lanciati dalla cartella esterna `PORTALE DELLE UTILITY ITALIANO` invece che dalla root del repo `portale-utility-italiano`, il deploy fallisce con `assets.directory ... does not exist` perché `public/` non è lì. Root corretta = quella che contiene `wrangler.toml` e `public/`. Verificare sempre `git status` (public/ tracciato) prima del push.

## Regola per ogni nuovo tool

1. Crea `content/tools/{slug}.json` conforme a `docs/tool-config-schema.md`. Il campo `cluster` deve essere una chiave esistente in `site.json` (la build fallisce altrimenti) e `tool.cardNote` compare nelle righe d'indice: scrivilo con l'iniziale maiuscola.
2. Crea il calcolatore `public/assets/js/calculators/{script}.js`: funzione pura + `registerCalculator("{logicId}", fn)`.
3. `npm run build` — pagina tool, pagina area, home e sitemap si rigenerano da sole; la build fallisce se il contratto è violato.
4. `npm run og` — genera l'immagine di anteprima del nuovo tool (senza, la pagina usa quella della home).
5. Non scrivere HTML a mano: la pagina è output del generatore.

## Stato / priorità

- Sito: **42 URL** = 31 tool + 4 pagine area + 6 pagine istituzionali + home, più `404.html`. **Calcolatori**: stipendio-netto, tredicesima, naspi (D.Lgs. 22/2015, riduzione composta del 3%), rivalutazione-istat-affitto (indice FOI con raccordi fra basi), calcolo-interessi-legali (art. 1284 c.c., formula AdE /36.500), calcolo-giorni-lavorativi (festività in `festivita.js`: L. 260/1949 e modifiche, 4 ottobre dal 2026), irpef, scorporo-iva, tfr, partita-iva-forfettario, rata-mutuo. **Generatori**: password, qr-code, uuid, calcolo-codice-fiscale (D.M. 23/12/1976 + `luoghi-catastali.js`, ISTAT), calcolo-iban (cifre di controllo ISO 13616; il CIN non si calcola: nessuna fonte ufficiale). **Convertitori**: valuta (tassi BCE live via Frankfurter + fallback statico), lunghezza, peso, temperatura, area, volume, velocita, tempo, dati, pressione, energia. **Validatori**: codice-catastale (ricerca nei due sensi su `luoghi-catastali.js`), codice-fiscale (checksum + decode data/sesso/luogo con la tabella ISTAT, gestione omocodia), partita-iva (art. 9 D.M. 1976, prefisso IT), iban (mod-97 + decode CIN/ABI/CAB/conto, sezione BIC).
  - Dati versionati: `tfr-2026.js`, `forfettario-2026.js`, `naspi-2026.js` (soglia e massimo dalla circolare INPS di gennaio), `istat-foi.js` (serie FOI dal 1996: **ogni mese** `npm run foi` verso metà mese, poi build e push), `interessi-legali.js` (**ogni dicembre**: nuova misura dal decreto MEF entro il 15/12, `notoFino` al 31/12 dell'anno dopo e `max` delle date nel config), `valute-2026-07.js` (+ `valute-live.js` per il fetch client-side). Brief fonti in `docs/research/`.
  - I 10 convertitori unità condividono un solo calcolatore `convertitore-unita.js` (logicId `unita-v1`, tabella master di fattori); le pagine differiscono solo per le `options` del config. Il campo `tabelle` del config genera in build le tabelle di conversione con lo stesso calcolatore (`scripts/lib/tabelle.mjs`).
  - Validatori e convertitori usano la **modalità calcolatore** (non serve una modalità dedicata): `outputPrimary` format `text` + `outputSecondary` per i campi decodificati.
- Dominio: **utilityitalia.it** — registrato su Aruba il 17/10/2026 (scadenza 17/10/2027), nameserver delegati a Cloudflare, zona **attiva**. In `site.json` → `domain`; da lì derivano email `info@utilityitalia.it`, robots, sitemap, canonical. Titolare compilato. **Deploy automatico**: il repo è collegato a Cloudflare Workers Builds (Worker `portaledelleutilityitaliano`), ogni push su `main` pubblica. Il blocco `[[routes]] custom_domain` in `wrangler.toml` è **attivo**: il deploy collega utilityitalia.it al Worker. www → apex con Redirect Rule. Procedura: `docs/guida-pubblicazione.md`.
- Verifica completa ottobre 2026: vedi `docs/verifica/report-2026-10.md` (errori trovati e corretti, checklist di go-live).
- Priorità contenuti: pagine dei codici catastali per provincia (proposta, da decidere). Ogni strumento elenca in fondo gli altri della sua area («Altri …»). Campi `date` (valore ISO aaaa-mm-gg). Formati di risultato: `currency2` (centesimi) e `out.<id>Label` per l'etichetta dinamica; celle `larga` su tutta la riga; `tabella` nelle sezioni della spiegazione (esclusa dal confronto di somiglianza).
- **Testi unici dal 1° gennaio 2027**: IVA (D.Lgs. 10/2026), imposte sui redditi (D.Lgs. 117/2026, abroga TUIR e L. 190/2014 commi 54–89 da quella data) e versamenti e riscossione (D.Lgs. 33/2025, sostituisce l'art. 23 DPR 600/1973). Tabella di corrispondenza e lista dei lavori in `docs/research/aggiornamento-2027.md`. Per il 2026 si citano DPR 633/1972, TUIR, L. 190/2014 e DPR 600/1973 con link Normattiva datati (`!vig=2026-01-30`), perché la vista «vigente» li mostra già abrogati. A gennaio 2027: `fisco-2027.js` e citazioni ai nuovi articoli (nota in `docs/verifica/registro-fiscale.md`).
- Monetizzazione prevista: AdSense (richiede dominio live + approvazione — non testabile in locale).
