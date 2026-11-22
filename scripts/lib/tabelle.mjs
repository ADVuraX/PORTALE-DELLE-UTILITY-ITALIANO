/**
 * TABELLE DI CONVERSIONE — calcolate in build con lo STESSO calcolatore della
 * pagina (public/assets/js/calculators/…), così una tabella non può dire una
 * cosa diversa dal convertitore che le sta sopra.
 *
 * Config del tool:
 *   "tabelle": [
 *     { "titolo": "Da pollici a centimetri", "da": "in", "a": "cm",
 *       "valori": [1, 2, 5, 10, 55] }
 *   ]
 * `da` e `a` devono essere fra le opzioni dei select `da`/`a` della pagina;
 * ogni riga è «valore unità-da» → risultato del calcolatore (già formattato).
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

/** Esegue dati e calcolatore in un contesto isolato e restituisce la funzione registrata. */
export function caricaCalcolatore(root, tool) {
  const registro = {};
  const ctx = { registerCalculator: (id, fn) => { registro[id] = fn; } };
  vm.createContext(ctx);
  const js = (rel) => path.join(root, "public", "assets", "js", rel);
  for (const d of tool.data || []) vm.runInContext(readFileSync(js("data/" + d), "utf8"), ctx, { filename: d });
  vm.runInContext(readFileSync(js("calculators/" + tool.script), "utf8"), ctx, { filename: tool.script });
  const fn = registro[tool.logicId];
  if (typeof fn !== "function") throw new Error(`calcolatore ${tool.logicId} non registrato da ${tool.script}`);
  return fn;
}

/** Controlli del contratto sulle tabelle: errori come stringhe. */
export function validaTabelle(cfg) {
  const errori = [];
  if (cfg.tabelle === undefined) return errori;
  if (!Array.isArray(cfg.tabelle) || !cfg.tabelle.length) return [`[${cfg.slug}] \`tabelle\` deve essere un array non vuoto`];
  const opzioni = (id) => {
    const campo = (cfg.tool.inputs || []).find((i) => i.id === id);
    return campo && Array.isArray(campo.options) ? campo.options : [];
  };
  cfg.tabelle.forEach((t, i) => {
    const p = `[${cfg.slug}] tabelle[${i}]`;
    if (!t.titolo) errori.push(`${p}: manca \`titolo\``);
    if (!opzioni("da").includes(t.da)) errori.push(`${p}: \`da\` = «${t.da}» non è fra le opzioni della pagina`);
    if (!opzioni("a").includes(t.a)) errori.push(`${p}: \`a\` = «${t.a}» non è fra le opzioni della pagina`);
    if (!Array.isArray(t.valori) || t.valori.length < 3 || !t.valori.every((v) => typeof v === "number" && isFinite(v))) {
      errori.push(`${p}: \`valori\` deve contenere almeno 3 numeri`);
    }
  });
  return errori;
}

/** Valore in notazione italiana per la colonna di sinistra: 1.5 → «1,5», 35000 → «35000». */
const numero = (v) => String(v).replace(".", ",");

/** [{ titolo, intestazioni, righe }] pronte per il template. */
export function calcolaTabelle(cfg, fn) {
  const etichetta = (id, u) => {
    const campo = cfg.tool.inputs.find((i) => i.id === id);
    return (campo.optionLabels && campo.optionLabels[u]) || u;
  };
  return cfg.tabelle.map((t) => {
    const righe = t.valori.map((v) => {
      const out = fn({ valore: v, da: t.da, a: t.a });
      if (!out || !out.risultato || out.risultato === "—") throw new Error(`[${cfg.slug}] tabella «${t.titolo}»: conversione di ${v} non riuscita`);
      return [`${numero(v)} ${out.simboloDa}`, out.risultato];
    });
    return { titolo: t.titolo, intestazioni: [etichetta("da", t.da), etichetta("a", t.a)], righe };
  });
}
