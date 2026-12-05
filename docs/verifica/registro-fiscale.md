# Registro fiscale — verifica ottobre 2026

Ogni valore usato dai calcolatori fiscali, con le fonti che lo confermano.
Legenda stato: **V** verificato (≥1 primaria + ≥1 conferma) · **I** ipotesi del
modello, dichiarata in pagina · **C** corretto in questa verifica.

Fonti primarie consultate (sigle usate sotto):

- **GU-199**: L. 30/12/2025 n. 199, GU n. 301 del 30/12/2025 — [Normattiva](https://www.normattiva.it/eli/id/2025/12/30/25G00212/ORIGINAL)
- **AdE-4E**: Agenzia Entrate, circolare 4/E del 16/05/2025 (L. 207/2024 e D.Lgs. 192/2024) — [PDF](https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare+lavoro+dipendente+LB2025+DD+IRPEF+n.+4+del+16+maggio+2025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91)
- **AdE-2E-24**: Agenzia Entrate, circolare 2/E del 06/02/2024 — [PDF](https://www.agenziaentrate.gov.it/portale/documents/20143/5866239/Circolare_n_2_del_06_02_2024.pdf/4ec75f44-b2c0-3af7-a45a-2d971d6f3c19)
- **730-26**: Istruzioni Modello 730/2026, agg. 28/05/2026, tabelle 4–6 — [PDF](https://www.agenziaentrate.gov.it/portale/documents/20143/9764684/730_2026_istruzioni_+agg+28+05+2026.pdf/0965387c-8738-287a-9378-1d038b997833)
- **AdE-IRPEF**: scheda "Aliquote e calcolo dell'IRPEF" — [AdE](https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef)
- **INPS-6**: circolare INPS n. 6 del 30/01/2026 (minimali, massimali, 1ª fascia)
- **INPS-8**: circolare INPS n. 8 del 03/02/2026 (Gestione separata 2026)
- **INPS-14**: circolare INPS n. 14 del 09/02/2026 (artigiani e commercianti 2026)
- **MEF-ADD**: Dipartimento Finanze, addizionale regionale IRPEF, pagina per regione — [MEF](https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/sceltaregione.htm)
- **DLgs-446**: D.Lgs. 446/1997 art. 50 (testo pubblicato dalle Regioni Toscana e FVG)
- **ISTAT-TFR**: nota ISTAT del 16/01/2026, coefficiente TFR dicembre 2025
- **AdE-TFR**: AdE, scheda "F24 imposta sostitutiva Tfr"; art. 19 TUIR (testo in GU)
- **COVIP**: "Disciplina delle prestazioni" e FAQ sul trattamento fiscale

## Stipendio netto (`fisco-2026.js`)

| ID | Valore | Fonti | Stato |
|---|---|---|---|
| F01 | Scaglioni IRPEF 2026: 23% fino a 28.000 · **33%** 28.000–50.000 · 43% oltre | GU-199 art. 1 c. 3; AdE-IRPEF; circ. RGS 4/2026 | V |
| F02 | Detrazione lavoro dipendente: 1.955 fino a 15.000; 1.910 + 1.190 × (28.000 − R)/13.000; 1.910 × (50.000 − R)/22.000; 0 oltre | AdE-4E par. 1; 730-26 tab. 6 | V |
| F03 | Maggiorazione +65 € per reddito complessivo 25.001–35.000 | 730-26 tab. 6 nota 4 | V |
| F04 | Minimi della detrazione: 690 € (indeterminato), 1.380 € (determinato), per R ≤ 15.000 | AdE-4E tabella p. 6; 730-26 tab. 6 nota 3 | V · **C** (non applicati) |
| F05 | Rapporti delle formule alle prime 4 cifre decimali | 730-26 tab. 6 nota 2 e tab. 2 nota 3 | V · **C** |
| F06 | Cuneo, somma esente: 7,1% fino a 8.500 · 5,3% fino a 15.000 · 4,8% fino a 20.000, sul reddito di lavoro dipendente, se reddito complessivo ≤ 20.000 | L. 207/2024 c. 4, testo in AdE-4E nota 11 | V |
| F07 | Cuneo, ulteriore detrazione: 1.000 € fra 20.000 e 32.000; 1.000 × (40.000 − R)/8.000 fino a 40.000 | L. 207/2024 c. 6, testo in AdE-4E nota 16 | V |
| F08 | Il cuneo deriva dalla L. 207/2024, senza termine finale (non dalla L. 199/2025, come scritto in precedenza) | AdE-4E | V · **C** (attribuzione) |
| F09 | Trattamento integrativo: 1.200 € se R ≤ 15.000 e imposta lorda > detrazione art. 13 **diminuita di 75 €** | AdE-4E par. 1.2 (L. 207/2024 c. 3); AdE-2E-24 | V · **C** (mancava −75 €) |
| F10 | Trattamento integrativo 15.000–28.000: solo per incapienza, importo = detrazioni − imposta lorda, max 1.200 € | DL 3/2020 art. 1 c. 1-bis; guide AdE | V |
| F11 | Detrazione figli 21–29 anni: 950 × (95.000 − R)/95.000; +15.000 al denominatore per ogni figlio oltre il primo; coefficiente troncato a 4 decimali | 730-26 tab. 4; AdE, art. 12 TUIR | V |
| F12 | Detrazione ascendenti conviventi: 750 × (80.000 − R)/80.000 | 730-26 tab. 5 | V |
| F13 | Contributi IVS lavoratore: privato 9,19% · pubblico 8,80% · apprendista 5,84% | circolari INPS; prassi paghe | V |
| F14 | +1% oltre la 1ª fascia di retribuzione pensionabile 2026: **56.224 €** | INPS-6; EcNews | V |
| F15 | L'addizionale regionale è dovuta solo se l'IRPEF netta è positiva | DLgs-446 art. 50 c. 2 | V · **C** (veniva sempre applicata) |
| F16 | Addizionali regionali 2026: 21 tabelle | MEF-ADD (date di pubblicazione in `fisco-2026.js`) | V · **C** (9 regioni errate) |

### F16 — dettaglio delle correzioni regionali

| Regione | Prima (dato errato) | Ora (MEF 2026) |
|---|---|---|
| Abruzzo | 1,73% fissa | 1,67% fino a 28.000 · 2,87% fino a 50.000 · 3,33% oltre |
| P.A. Bolzano | 1,23% fissa | 1,23% fino a 50.000 · 1,73% oltre; detrazione 430,50 € fino a 90.000; detrazione oltre 50.000 fino a 125 € |
| Calabria | 2,03% fissa | 1,73% fissa |
| Campania | 2,03 / 2,13 / 2,33 / 3,33 | 1,73 / 2,96 / 3,20 / 3,33 |
| Emilia-Romagna | 1,33 / 1,93 / 2,03 / 2,33 | 1,33 / 1,93 / 2,78 / 3,33 |
| Friuli Venezia Giulia | 0,70% sulla fascia fino a 15.000, poi 1,23% | 0,70% **sull'intero** se ≤ 15.000, altrimenti 1,23% sull'intero |
| Lazio | 1,73 / 2,73 / 2,93 / 3,33 | ≤ 28.000: 1,73% sull'intero; oltre: 1,73 / 3,33; detrazione 60 € fra 28.001 e 30.000 |
| Liguria | 1,23 / 1,81 / 2,31 / 2,33 | 1,23 fino a 28.000 · 3,18 · 3,23 |
| Umbria | 1,23 fino a 28.000 per tutti | ≤ 28.000: 1,23% sull'intero; oltre: 1,73 / 3,02 / 3,12 / 3,33; detrazione 150 € fra 28.001 e 50.000 |

Non modellate (dichiarato in pagina): detrazioni regionali per figli o disabilità
(Bolzano, Trento, Campania, Piemonte, Puglia, Sardegna, Marche, Veneto).

### Confronto esterno (RAL 30.000 €, 13 mensilità, privato)

| Fonte | IRPEF netta | Netto annuo | Scarto spiegato |
|---|---|---|---|
| Questo sito (Lombardia, solo addizionale regionale) | 3.221,63 | 23.643,43 | — |
| stipendionettocalcolatore.it (senza addizionali) | 3.287 | 23.956 | +65 € di IRPEF: non applica la maggiorazione F03. Senza addizionale il nostro netto è 24.021 € (24.021 − 23.956 = 65 €) |
| sum.money (con addizionali) | 3.287 | 23.442 | stessa maggiorazione F03 (65 €) + addizionale comunale, che qui non è inclusa |

Netto mensile: 1.818,73 € contro 1.803 € — scarto di 15,73 €/mese, interamente
spiegato da maggiorazione F03 ed addizionale comunale. Nessuno scarto non spiegato.

## TFR (`tfr-2026.js`)

| ID | Valore | Fonti | Stato |
|---|---|---|---|
| T01 | Quota annua = retribuzione / 13,5 | art. 2120 c.c.; AdE | V |
| T02 | Contributo 0,50% (L. 297/1982 art. 3) trattenuto dalla quota | messaggio INPS 413/2020 (L. 296/2006 c. 756); INPS msg. 1817/2019 | V |
| T03 | Non dovuto dagli apprendisti | prassi paghe (fonte secondaria) | I · non modellato, dichiarato |
| T04 | Rivalutazione = 1,5% fisso + 75% dell'aumento FOI | AdE (scheda imposta sostitutiva Tfr) | V |
| T05 | Coefficiente dicembre 2025: 2,311148% | ISTAT-TFR; EcNews; mySolution | V |
| T06 | Imposta sostitutiva 17% sulla rivalutazione | AdE (scheda imposta sostitutiva Tfr) | V |
| T07 | Tassazione separata: aliquota media IRPEF su reddito di riferimento = TFR × 12 / anni; riliquidazione AdE con media dei 5 anni precedenti | art. 19 TUIR (GU); circ. AdE 3/E 2012 | V |
| T08 | Fondo pensione: aliquota finale 15%, −0,30 punti per anno oltre il 15°, riduzione massima 6 punti (minimo 9%) | COVIP | V |
| T09 | Rendimenti del fondo tassati al 20% (12,5% sulla quota in titoli di Stato) | COVIP FAQ | V (il tool usa 20% su tutto: ipotesi dichiarata) |
| T10 | Al fondo pensione affluisce la quota intera (senza lo 0,50%) | non verificata su fonte primaria | I · dichiarata, effetto ≈ 7% della quota |
| T11 | RAL costante; coefficiente di dicembre 2025 applicato a ogni anno futuro | — | I · dichiarata |

## Regime forfettario (`forfettario-2026.js`)

| ID | Valore | Fonti | Stato |
|---|---|---|---|
| P01 | Soglia ricavi 85.000 €; oltre 100.000 € uscita immediata | L. 190/2014 c. 54 e 71 (mod. L. 197/2022) | V |
| P02 | Coefficienti di redditività 40 / 54 / 62 / 67 / 78 / 86 | L. 190/2014 all. 4 | V |
| P03 | Imposta sostitutiva 15%; 5% per i primi 5 anni alle condizioni del c. 65 | L. 190/2014 c. 64–65 | V |
| P04 | Gestione separata 2026: 26,07% (professionisti senza altra copertura), 24% (pensionati/altra copertura); massimale 122.295 € | INPS-8; EcNews; Orizzontescuola | V |
| P05 | Artigiani 24% / commercianti 24,48%, +1% oltre 56.224 €; minimale 18.808 €; contributo fisso 4.521,36 € / 4.611,64 € | INPS-14; partitaiva.it; fiscomania | V |
| P06 | Massimale art./comm.: 122.295 € (iscritti dal 1996), 93.707 € (con anzianità prima del 1996) | INPS-14 | V (il tool usa 122.295: dichiarato) |
| P07 | Riduzione contributiva 35% per forfettari artigiani/commercianti, su domanda | L. 190/2014 c. 77 | V |
| P08 | Contributi dedotti nell'anno stesso del reddito (nella realtà: per cassa, l'anno del pagamento) | — | I · dichiarata |
| P09 | Causa di esclusione: redditi di lavoro dipendente/pensione oltre 35.000 € nell'anno precedente — soglia **transitoria** per 2025 e 2026 (ordinaria: 30.000 €, L. 190/2014 c. 57 lett. d-ter) | L. 207/2024 art. 1 c. 12; prorogata da GU-199 art. 1 c. 27 ("gli anni 2025 e 2026"); Studio Pizzano, ItaliaOggi | V · non modellata, citata in pagina |

## Scorporo IVA (`iva.js`)

Letti su Normattiva il 26/10/2026, testo vigente al 30/01/2026 (`!vig=2026-01-30`).

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| I01 | Aliquota ordinaria 22%; ridotte 4%, 5%, 10% per tabella A parti II, II-bis, III | DPR 633/1972 art. 16 | V |
| I02 | Esempi: 4% latte fresco (II n. 3), pane (II), frutta (II n. 8); 5% basilico, rosmarino, salvia freschi (II-bis n. 1-bis), prestazioni socio-sanitarie di cooperative sociali (II-bis n. 1); 10% prestazioni ai clienti alloggiati nelle strutture ricettive (III n. 120), somministrazioni di alimenti e bevande (III n. 121) | DPR 633/1972 tabella A | V |
| I03 | Fattura: aliquota, imposta e imponibile con arrotondamento al centesimo di euro | DPR 633/1972 art. 21 c. 2 lett. l | V |
| I04 | Testo unico IVA: in vigore dal 31/01/2026, si applica dal 1° gennaio 2027 (art. 171); art. 34 = stesse aliquote, tabella A parti II, III, IV; abroga l'art. 16 DPR 633/1972 | D.Lgs. 10/2026 | V |
| I05 | Forfettari: niente rivalsa IVA per le operazioni nazionali | L. 190/2014 art. 1 c. 58 lett. a | V |
| I06 | Mezzo centesimo per eccesso; nello scorporo IVA = prezzo − imponibile arrotondato | — | I · convenzione dello strumento, dichiarata |
| I07 | Riferimento indipendente in centesimi interi: 4 aliquote × 2.000 importi, scorporo e aggiunta | `tests/fiscale.test.mjs` | V |

## Calcolatore IRPEF (`irpef.js`, dati in `fisco-2026.js`)

Letti su Normattiva il 26/10/2026, testo vigente al 30/01/2026.

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| R01 | Scaglioni 23% fino a 28.000, 33% fino a 50.000, 43% oltre; detrazioni fino a concorrenza dell'imposta lorda (c. 3) | TUIR art. 11 | V |
| R02 | Dipendenti: 1.955 (≤ 15.000; minimi 690/1.380), 1.910 + 1.190 × (28.000 − R)/13.000, 1.910 × (50.000 − R)/22.000; +65 € per 25.001–35.000 | TUIR art. 13 c. 1 e 1.1 | V (già F02) |
| R03 | Pensioni: 1.955 (≤ 8.500; minimo 713), 700 + 1.255 × (28.000 − R)/19.500, 700 × (50.000 − R)/22.000; +50 € per 25.001–29.000 | TUIR art. 13 c. 3 e 3-bis | V |
| R04 | Autonomi e impresa minore (artt. 53, 66 e altri del c. 5): 1.265 (≤ 5.500), 500 + 765 × (28.000 − R)/22.500, 500 × (50.000 − R)/22.000; +50 € per 11.001–17.000 | TUIR art. 13 c. 5 e 5-ter | V |
| R05 | Rapporti alle prime quattro cifre decimali; reddito complessivo al netto dell'abitazione principale | TUIR art. 13 c. 6 e 6-bis | V |
| R06 | Ulteriore detrazione dipendenti 1.000 € fra 20.000 e 32.000, decrescente a zero a 40.000 | L. 207/2024 c. 6, circ. AdE 4/E/2025 | V (già F04) |
| R07 | Soglie di imposta zero: 8.500 € dipendenti e pensionati, 5.500 € autonomi (1.955/0,23 e 1.265/0,23) | calcolo da R01–R04 | V |
| R08 | Riferimento indipendente: 4.000 redditi × 4 tipi; coerenza con lo stipendio netto | `tests/fiscale.test.mjs` | V |
| R09 | Anno intero, nessun onere, niente familiari, addizionali, trattamento integrativo | — | I · perimetro dichiarato in pagina |

## Rata del mutuo (`mutuo.js`)

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| M01 | Ammortamento alla francese il più diffuso in Italia: rata fissa, quota capitale crescente, interessi decrescenti; interessi sul capitale residuo | Banca d'Italia, guida «Il mutuo ipotecario in parole semplici» (PDF letto il 26/10/2026), p. 9–10 | V |
| M02 | Esempio: 150.000 € al 2,1% fisso, 20 anni, mensile → rata 766 €; prima rata 503 € capitale + 263 € interessi; ultima 765 € + 1 € | guida Banca d'Italia, p. 10 | V · riprodotto dal calcolatore (765,95 €) e nei test |
| M03 | Tasso fisso costante; variabile legato a un parametro, rialzo più pesante sui mutui lunghi | guida Banca d'Italia, p. 6 | V |
| M04 | TAEG: interessi + istruttoria, incasso rata, imposte, servizi accessori obbligatori, perizia; esclude spese notarili | guida Banca d'Italia, glossario | V |
| M05 | Portabilità senza spese né penali, anche senza consenso della banca originaria | guida Banca d'Italia, glossario e diritti | V |
| M06 | Nullità delle penali per estinzione anticipata, totale o parziale, dei mutui per acquisto/ristrutturazione di abitazione o attività delle persone fisiche | D.Lgs. 385/1993 art. 120-ter (Normattiva) | V |
| M07 | Tasso del periodo = TAN / numero di rate annue | coerente con l'esempio M02 | I · convenzione dichiarata |
| M08 | Riferimento indipendente: piano simulato rata per rata su 270 combinazioni (debito finale zero, interessi, debito a metà) | `tests/fiscale.test.mjs` | V |

## Tredicesima (`tredicesima.js`, dati in `fisco-2026.js`)

Letti su Normattiva il 27/10/2026.

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| T01 | Industria: gratifica natalizia 200 ore (operai), tredicesima sulla retribuzione globale mensile di fatto (impiegati); dodicesimi per i mesi di servizio in caso di inizio o fine nell'anno | DPR 1070/1960, concordato 27/10/1946 art. 17 | V |
| T02 | Mensilità aggiuntive: ritenuta con aliquote IRPEF e scaglioni annui ragguagliati a mese, senza detrazioni (che valgono solo per la lett. a) | DPR 600/1973 art. 23 c. 2 lett. a–b (vigente 30/01/2026) | V |
| T03 | Conguaglio entro il 28 febbraio successivo (o alla cessazione) con le detrazioni artt. 12–13 TUIR | DPR 600/1973 art. 23 c. 3 | V |
| T04 | Reddito di lavoro dipendente ai fini contributivi = quello del TUIR (tredicesima compresa) | L. 153/1969 art. 12 (vigente 30/01/2026) | V |
| T05 | Aliquote INPS 9,19 / 8,80 / 5,84% | come F13 | V |
| T06 | Mesi interi; frazioni e voci escluse secondo il CCNL; niente 1% oltre 56.224 €, addizionali, cuneo, trattamento integrativo | — | I · perimetro dichiarato |
| T08 | NoiPA: nessuna detrazione d'imposta sulla tredicesima; pagata con lo stipendio di dicembre a chi è in servizio al 1° dicembre con almeno 1/12; cessati: ratei con la rata di dicembre; esclusi straordinari, indennità ferie, rimborsi spese, indennità sostitutive | NoiPA (MEF), «Tredicesima mensilità – Modalità di gestione e pagamento» (PDF letto il 14/11/2026) | V |
| T09 | Pensioni: pagamento di dicembre 2026 il 1° dicembre; tredicesima fra le mensilità luglio–dicembre | INPS circ. 153 del 19/12/2025, par. 13 | V |
| T10 | Rata di dicembre senza addizionali (recuperate in 11 rate gennaio–novembre); importo aggiuntivo 154,94 € (art. 70 L. 388/2000) in via provvisoria | INPS, «Il cedolino di pensione di dicembre 2025» | V |
| T11 | Netto della tredicesima delle pensioni NON calcolato: regole INPS sulle detrazioni non verificate (circ. INPS 1982 descrive un conguaglio annuale sulla tredicesima) | — | I · escluso dichiaratamente |
| T07 | Riferimento: griglia 4 rapporti × 93 retribuzioni × 4 durate con scaglioni mensili | `tests/fiscale.test.mjs` | V |

## NASpI (`naspi.js`, dati in `naspi-2026.js`)

Letti il 16/11/2026: Normattiva (D.Lgs. 22/2015 artt. 3–6) e circolari INPS in PDF o sulla Bussola.

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| N01 | Requisiti: disoccupazione involontaria, stato di disoccupazione, 13 settimane di contributi nei 4 anni; eccezioni giusta causa e risoluzione consensuale ex art. 7 L. 604/1966; 30 giornate non più richieste dal 2022 | D.Lgs. 22/2015 art. 3 c. 1, 1-bis, 2; INPS circ. 2/2022 | V |
| N02 | Dal 1/1/2025: dopo dimissioni o risoluzione consensuale da tempo indeterminato nei 12 mesi precedenti servono 13 settimane successive; esclusi i casi del c. 2 e le dimissioni ex art. 55 D.Lgs. 151/2001 | D.Lgs. 22/2015 art. 3 c. 1 lett. c-bis | V · non modellato (controlla l'INPS) |
| N03 | Base: imponibile previdenziale dei 4 anni (con mensilità aggiuntive) / settimane × 4,33; tutte le settimane, anche parziali | art. 4 c. 1; INPS circ. 94/2015 § 2.3 | V |
| N04 | 75% fino alla soglia; oltre, 75% della soglia + 25% dell'eccedenza; massimale | art. 4 c. 2 | V |
| N05 | 2026: soglia 1.456,72 €, massimo 1.584,70 €; nessuna riduzione art. 26 L. 41/1986 (5,84%, che si applica alla CIG) | INPS circ. 4 del 28/01/2026 §§ 2 e 6 | V |
| N06 | Riduzione 3% al mese dal 6° mese (151° giorno), dall'8° (211°) con 55 anni alla domanda, per cessazioni dal 1/1/2022 | art. 4 c. 3 (L. 234/2021 c. 221); INPS circ. 2/2022 § 5 | V |
| N07 | Riduzione composta: ogni 3% sull'importo già ridotto | INPS circ. 122/2021 § 2 (esempio) | V |
| N08 | Durata = metà delle settimane dei 4 anni, escluse quelle già usate (anche in forma anticipata); l'esclusione vale solo per la durata | art. 5; INPS circ. 94/2015 § 2.5 | V |
| N09 | Frazione di mese: importo mensile / 30 al giorno | INPS circ. 94/2015 § 2.3 | V |
| N10 | Giorni = settimane × 7 arrotondati per difetto; mesi di 30 giorni | coerente con N06 e N09 | I · arrotondamento dichiarato |
| N11 | Domanda telematica entro 68 giorni (decadenza); decorrenza dall'8° giorno dopo la cessazione o dal giorno dopo la domanda | art. 6 | V |
| N12 | Tassata come il reddito che sostituisce (lavoro dipendente) | TUIR art. 6 c. 2 (vigente 30/01/2026) | V |
| N13 | Periodi coperti da contribuzione figurativa senza oneri per il lavoratore | INPS, «Cos'è e come funziona la NASpI» | V |
| N14 | Modalità «RAL»: RAL / 52 × 4,33 coincide con N03 se la retribuzione è costante | algebra | V |
| N15 | Riferimento indipendente: importo dall'art. 4 e totale giorno per giorno su oltre 3.000 casi | `tests/fiscale.test.mjs` | V |
| N16 | Fuori perimetro: IRPEF, riduzioni per lavoro durante la NASpI, anticipazione, frontalieri, NASpI iniziate prima del 2026, DIS-COLL | — | I · perimetro dichiarato |
| N17 | Somma non imponibile L. 207/2024 c. 4 (7,1/5,3/4,8% con reddito ≤ 20.000 €) pagata anche sulla NASpI da novembre 2026, arretrati dal 1/1/2026; esclusa DIS-COLL (letto il 05/12/2026) | INPS messaggio 3649 del 10/11/2026 | V · non calcolata, citata in pagina |
| N18 | Anticipazione NASpI in due rate (70% + 30%) per le domande dal 1/1/2026, legge di bilancio 2026 | INPS, notizia 8/4/2026 (messaggio 1215 del 7/4/2026) | V · **C** (la pagina diceva «in un'unica soluzione») |

## Rivalutazione ISTAT dell'affitto (`rivalutazione-istat.js`, dati in `istat-foi.js`)

Letti il 16/11/2026. Serie scaricata da ISTAT Rivaluta (tavola «Indici nazionali generali e
coefficienti di raccordo tra basi diverse», FOI senza tabacchi, Ecoicop v2) e aggiornata ogni mese con `npm run foi`.

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| A01 | Indice per adeguare canoni e assegni: FOI senza tabacchi, pubblicato in GU | ISTAT, «Indice dei prezzi per le rivalutazioni monetarie»; L. 392/1978 art. 81 | V |
| A02 | Produzione mensile dal febbraio 1992 (L. 81/1992) | nota ISTAT sulle variazioni e i coefficienti di raccordo (gennaio 2026) | V |
| A03 | Base 2025 = 100 da gennaio 2026, Ecoicop v2; raccordi 1,214 (2015→2025), 1,071 (2010→2015), 1,373 (1995→2010) | stessa nota; pagina ISTAT; tavola Rivaluta | V |
| A04 | Variazione = rapporto × raccordi × 100 − 100, arrotondata a un decimale; coefficiente arrotondato a tre decimali | stessa nota | V |
| A05 | Esempio gennaio 2009 → gennaio 2026: +33,6%, coefficiente 1,336 | stessa nota (esempi 1 e 3) | V · test |
| A06 | Settembre 2026: indice 104,3; +4,0% su 12 mesi; +5,5% su 24 mesi | pagina ISTAT (settembre 2026) | V · test |
| A07 | Non abitativo: aggiornamento annuale se pattuito, su richiesta del locatore, max 75% della variazione FOI dell'anno precedente per i contratti entro la durata dell'art. 27 | L. 392/1978 art. 32 | V |
| A08 | Art. 24 L. 392/1978 abrogato per le locazioni abitative | L. 431/1998 art. 14 c. 4 (nota Normattiva sull'art. 24) | V |
| A09 | Canone concordato: accordi territoriali, aggiornamento non oltre il 75% della variazione ISTAT dell'anno precedente, se non c'è cedolare secca | D.M. 16/01/2017 art. 1 c. 9 (GU n. 62 del 15/03/2017) | V |
| A10 | Cedolare secca: sospesa per la durata dell'opzione ogni richiesta di aggiornamento, ISTAT compreso; raccomandata preventiva | D.Lgs. 23/2011 art. 3 c. 11 (vigente 30/01/2026; abrogato dal D.Lgs. 117/2026 dal 2027) | V |
| A11 | Canone libero: percentuale pattuita nel contratto | nessuna norma che fissi un limite dopo l'abrogazione A08 | I · formulato come rinvio al contratto |
| A12 | Riferimento indipendente: indici riportati in base 1995, oltre 1.500 coppie di mesi | `tests/fiscale.test.mjs` | V |
| A13 | Fuori perimetro: arretrati, interessi, decorrenza della richiesta, scelta del mese | — | I · rinvio al contratto |

## Interessi legali (`interessi-legali.js`, dati in `interessi-legali.js`)

Letti il 16/11/2026.

| # | Valore / affermazione | Fonte primaria | Stato |
|---|---|---|---|
| L01 | 5% fino al 15/12/1990; 10% dal 16/12/1990; 5% dal 01/01/1997 con delega al Ministro (decreto entro il 15 dicembre, altrimenti invariato) | Normattiva, art. 1284 c.c. nelle versioni per data (`!vig=`); L. 353/1990 art. 1; L. 662/1996 art. 2 c. 185 | V |
| L02 | Misure dal 1999 al 2026 con data del decreto e numero della GU (23 righe in `interessi-legali.js`) | Gazzetta Ufficiale, art. 1284 c.c., note di aggiornamento (129a … 348) | V · test |
| L03 | Interessi convenzionali senza misura = tasso legale; interessi ultralegali solo per iscritto | art. 1284 c. 2–3 c.c. | V |
| L04 | Comma 4: dopo la domanda giudiziale tasso delle transazioni commerciali; procedimenti dal 30° giorno dopo la L. 162/2014; anche arbitrato (c. 5) | art. 1284 c. 4–5; nota (242) | V · non calcolato |
| L05 | Formula: importo × tasso × giorni / 36.500 | AdE, scheda ravvedimento «Come regolarizzare i versamenti» | V |
| L06 | Denominatore 365 anche negli anni bisestili | AdE, guida agli affitti § 5.3 | V |
| L07 | Giorni dal giorno dopo la data iniziale alla data finale compresa (giorni di ritardo) | coerente con L05 | I · convenzione dichiarata in pagina |
| L08 | Anatocismo: solo dalla domanda giudiziale o per convenzione successiva, interessi dovuti da almeno sei mesi | art. 1283 c.c. | V |
| L09 | Deposito cauzionale: massimo tre mensilità, interessi legali al conduttore alla fine di ogni anno | L. 392/1978 art. 11 | V |
| L10 | Riferimento indipendente: somma giorno per giorno su 2.000 intervalli casuali 1990–2026 | `tests/fiscale.test.mjs` | V |
| L11 | Tasso 2027 non ancora fissato: il calcolatore si ferma al 31/12/2026 | art. 1284 c.c. (decreto entro il 15/12) | V · aggiornare a dicembre |

**Nota per il 2027.** Su Normattiva la vista «vigente» mostra già come abrogati
l'art. 16 DPR 633/1972 (D.Lgs. 10/2026) e i commi 54–89 della L. 190/2014
(D.Lgs. 117/2026, Testo unico delle imposte sui redditi, che si applica dal
1° gennaio 2027 — art. 377 — e abroga da quella data anche le norme dell'IRPEF
oggi nel TUIR, art. 376). Per l'anno d'imposta 2026 le norme citate restano
quelle applicabili; i link a Normattiva vanno datati (`!vig=`). Da gennaio 2027
tutte le citazioni normative del sito vanno riportate ai nuovi testi unici. Anche
l'art. 23 DPR 600/1973 passa al D.Lgs. 33/2025 (art. 33, dal 1° gennaio 2027): tabella
completa in `docs/research/aggiornamento-2027.md`.

## Fuori perimetro (citati come esclusioni in pagina)

- Addizionale comunale; coniuge a carico; flat tax 2026 su aumenti contrattuali,
  premi di risultato e maggiorazioni (circ. AdE 2/E del 24/02/2026); riduzione
  delle detrazioni per oneri sopra 200.000 € (L. 199/2025 c. 4).
