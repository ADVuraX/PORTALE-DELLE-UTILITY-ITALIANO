/**
 * TABELLE DI CONVERSIONE — le tabelle dei convertitori si calcolano in build
 * con lo stesso calcolatore della pagina (scripts/lib/tabelle.mjs). Qui si
 * controlla il contratto e si confrontano alcune righe con le definizioni
 * esatte delle unità (accordo internazionale del 1959 su iarda e libbra;
 * NIST SP 811 per bar, nodo, caloria termochimica).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./carica.mjs";
import { caricaCalcolatore, validaTabelle, calcolaTabelle } from "../scripts/lib/tabelle.mjs";

const dir = path.join(ROOT, "content", "tools");
const configs = readdirSync(dir).filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(path.join(dir, f), "utf8")));
const conTabelle = configs.filter((c) => c.tabelle);

/** Tutte le righe calcolate, per titolo di tabella: { "Da pollici a centimetri": { "1 in": "2,54 cm" } }. */
const righe = {};
for (const cfg of conTabelle) {
  for (const t of calcolaTabelle(cfg, caricaCalcolatore(ROOT, cfg.tool))) righe[t.titolo] = Object.fromEntries(t.righe);
}

test("tabelle: i 10 convertitori di unità ne hanno almeno tre, valide per il contratto", () => {
  const unita = configs.filter((c) => c.tool.logicId === "unita-v1");
  assert.equal(unita.length, 10);
  for (const c of unita) {
    assert.ok(c.tabelle && c.tabelle.length >= 3, `${c.slug} senza tabelle`);
    assert.deepEqual(validaTabelle(c), [], c.slug);
  }
});

test("tabelle: righe uguali alle definizioni esatte delle unità", () => {
  const attese = [
    ["Da pollici a centimetri", "1 in", "2,54 cm"],
    ["Da pollici a centimetri", "55 in", "139,7 cm"],
    ["Da piedi a metri", "1 ft", "0,3048 m"],
    ["Da miglia a chilometri", "1 mi", "1,609344 km"],
    ["Da libbre a chilogrammi", "100 lb", "45,359237 kg"],
    ["Da once a grammi", "16 oz", "453,59237 g"],
    ["Da galloni USA a litri", "1 gal US", "3,785412 l"],
    ["Da galloni UK a litri", "1 gal UK", "4,54609 l"],
    ["Da gradi Celsius a Fahrenheit", "37 °C", "98,6 °F"],
    ["Da gradi Celsius a Fahrenheit", "-40 °C", "-40 °F"],
    ["Da gradi Celsius a kelvin", "0 °C", "273,15 K"],
    ["Da nodi a km/h", "1 kn", "1,852 km/h"],
    ["Da chilocalorie a kilojoule", "1 kcal", "4,184 kJ"],
    ["Da wattora a joule", "1 Wh", "3600 J"],
    ["Da bar a psi", "1 bar", "14,503774 psi"],
    ["Da ettari a metri quadri", "1 ha", "10000 m²"],
    ["Da TB (decimali) a GiB (binari)", "1 TB", "931,322575 GiB"],
  ];
  for (const [titolo, da, a] of attese) assert.equal(righe[titolo] && righe[titolo][da], a, `${titolo}: ${da}`);
});

test("tabelle: singolare con 1 («1 giorno», «1 settimana»)", () => {
  assert.equal(righe["Da giorni a ore"]["1 giorno"], "24 h");
  assert.equal(righe["Da giorni a settimane"]["7 giorni"], "1 settimana");
});

test("tabelle: un'unità che non è fra le opzioni della pagina blocca la build", () => {
  const cfg = structuredClone(configs.find((c) => c.slug === "convertitore-peso"));
  cfg.tabelle = [{ titolo: "Sbagliata", da: "kg", a: "km", valori: [1, 2, 3] }];
  assert.match(validaTabelle(cfg).join(" "), /«km» non è fra le opzioni/);
});
