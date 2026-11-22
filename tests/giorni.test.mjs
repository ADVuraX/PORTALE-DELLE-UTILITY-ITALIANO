/**
 * GIORNI LAVORATIVI — riferimento indipendente: Pasqua con l'algoritmo di
 * Oudin (diverso da quello «anonimo» del calcolatore) e festività riscritte qui
 * dalle norme (L. 260/1949 art. 2, L. 54/1977, D.P.R. 792/1985, L. 336/2000,
 * L. 151/2025), poi conteggio giorno per giorno.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { calcolatore, ROOT } from "./carica.mjs";

const giorni = calcolatore("giorni-lavorativi-v1", "giorni-lavorativi.js", ["festivita.js"]);
const DAY = 86400000;

/** Pasqua gregoriana, algoritmo di Oudin (1940): [mese, giorno]. */
function pasquaOudin(y) {
  const c = Math.floor(y / 100), n = y - 19 * Math.floor(y / 19), k = Math.floor((c - 17) / 25);
  let i = c - Math.floor(c / 4) - Math.floor((c - k) / 3) + 19 * n + 15;
  i = i - 30 * Math.floor(i / 30);
  i = i - Math.floor(i / 28) * (1 - Math.floor(i / 28) * Math.floor(29 / (i + 1)) * Math.floor((21 - n) / 11));
  let j = y + Math.floor(y / 4) + i + 2 - c + Math.floor(c / 4);
  j = j - 7 * Math.floor(j / 7);
  const l = i - j, m = 3 + Math.floor((l + 40) / 44), d = l + 28 - 31 * Math.floor(m / 4);
  return [m, d];
}

function festivoRif(t, patrono) {
  const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, g = d.getUTCDate();
  const fisse = [[1, 1], [1, 6], [4, 25], [5, 1], [6, 2], [8, 15], [11, 1], [12, 8], [12, 25], [12, 26]];
  if (y >= 2026) fisse.push([10, 4]);
  if (fisse.some(([fm, fg]) => fm === m && fg === g)) return true;
  const [pm, pg] = pasquaOudin(y);
  const lunedi = new Date(Date.UTC(y, pm - 1, pg) + DAY);
  if (lunedi.getUTCMonth() + 1 === m && lunedi.getUTCDate() === g) return true;
  return !!patrono && patrono[1] === m && patrono[0] === g;
}
function contaRif(dal, al, sabato, patrono) {
  let n = 0;
  for (let t = Date.parse(dal + "T00:00:00Z"); t <= Date.parse(al + "T00:00:00Z"); t += DAY) {
    const w = new Date(t).getUTCDay();
    if (w === 0 || (w === 6 && !sabato)) continue;
    if (!festivoRif(t, patrono)) n++;
  }
  return n;
}

test("Pasqua: algoritmo del calcolatore uguale a quello di Oudin dal 1583 al 4099", () => {
  for (let y = 1583; y <= 4099; y++) assert.deepEqual(giorni.pasqua(y), pasquaOudin(y), String(y));
});

test("giorni lavorativi: casi a mano (dicembre 2026 = 21; 2026 = 254; 2027 = 254)", () => {
  assert.equal(giorni({ modo: "conta", dal: "2026-12-01", al: "2026-12-31" }).lavorativi, 21);
  assert.equal(giorni({ modo: "conta", dal: "2026-01-01", al: "2026-12-31" }).lavorativi, 254);
  assert.equal(giorni({ modo: "conta", dal: "2027-01-01", al: "2027-12-31" }).lavorativi, 254);
});

test("4 ottobre festivo solo dal 2026 (L. 151/2025); 4 novembre mai (L. 54/1977)", () => {
  assert.equal(giorni({ modo: "conta", dal: "2024-10-04", al: "2024-10-04" }).lavorativi, 1, "venerdì 4/10/2024");
  assert.equal(giorni({ modo: "conta", dal: "2027-10-04", al: "2027-10-04" }).lavorativi, 0, "lunedì 4/10/2027");
  assert.equal(giorni({ modo: "conta", dal: "2026-11-04", al: "2026-11-04" }).lavorativi, 1, "mercoledì 4/11/2026");
});

test("giorni lavorativi: 3.000 intervalli casuali 2001–2100 contro il riferimento", () => {
  let seme = 11;
  const rnd = () => ((seme = (seme * 1103515245 + 12345) % 2147483648) / 2147483648);
  const a0 = Date.parse("2001-01-01T00:00:00Z"), a1 = Date.parse("2100-12-31T00:00:00Z");
  for (let k = 0; k < 3000; k++) {
    const a = a0 + Math.floor(rnd() * (a1 - a0) / DAY) * DAY;
    const b = Math.min(a1, a + Math.floor(rnd() * 800) * DAY);
    const dal = new Date(a).toISOString().slice(0, 10), al = new Date(b).toISOString().slice(0, 10);
    const sabato = rnd() < 0.3;
    const patrono = rnd() < 0.3 ? [1 + Math.floor(rnd() * 28), 1 + Math.floor(rnd() * 12)] : null;
    const input = { modo: "conta", dal, al, sabato };
    if (patrono) Object.assign(input, { patrono: true, patronoGiorno: patrono[0], patronoMese: patrono[1] });
    assert.equal(giorni(input).lavorativi, contaRif(dal, al, sabato, patrono), JSON.stringify(input));
  }
});

test("data dopo N giorni: coerente con il conteggio fra le due date", () => {
  for (const [dal, n] of [["2026-12-18", 10], ["2026-04-03", 1], ["2027-12-23", 5], ["2026-01-01", 254]]) {
    const o = giorni({ modo: "aggiungi", dal, giorni: n });
    const giornoDopo = new Date(Date.parse(dal + "T00:00:00Z") + DAY).toISOString().slice(0, 10);
    assert.equal(contaRif(giornoDopo, o.data, false, null), n, `${dal} + ${n}`);
    assert.equal(contaRif(o.data, o.data, false, null), 1, "la data trovata è lavorativa");
  }
  assert.equal(giorni({ modo: "aggiungi", dal: "2026-12-18", giorni: 10 }).risultato, "martedì 5 gennaio 2027");
});

test("la tabella delle festività 2026–2027 in pagina coincide con il calcolatore", () => {
  const cfg = JSON.parse(readFileSync(path.join(ROOT, "content", "tools", "calcolo-giorni-lavorativi.json"), "utf8"));
  const tab = cfg.spiegazione.sezioni.find((s) => s.tabella).tabella;
  const SETT = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  for (const [nome, data, c2026, c2027] of tab.righe) {
    for (const [anno, cella] of [[2026, c2026], [2027, c2027]]) {
      if (data === "varia") {
        const [m, g] = pasquaOudin(anno);
        const lun = new Date(Date.UTC(anno, m - 1, g) + DAY);
        assert.equal(cella, `${lun.getUTCDate()} ${MESI[lun.getUTCMonth()]}`, `${nome} ${anno}`);
      } else {
        const [g, mese] = data.replace("°", "").split(" ");
        const w = new Date(Date.UTC(anno, MESI.indexOf(mese), Number(g))).getUTCDay();
        assert.equal(cella, SETT[w], `${nome} ${anno}`);
        const elenco = giorni({ modo: "conta", dal: `${anno}-01-01`, al: `${anno}-12-31` }).elenco;
        assert.ok(elenco.includes(`${String(g).padStart(2, "0")}/${String(MESI.indexOf(mese) + 1).padStart(2, "0")}/${anno}`), `${nome} ${anno} manca nell'elenco`);
      }
    }
  }
});

test("giorni lavorativi: messaggi per dati mancanti o fuori intervallo", () => {
  assert.match(giorni({ modo: "conta", dal: "2026-05-10", al: "2026-05-01" }).risultatoLabel, /dopo/);
  assert.match(giorni({ modo: "conta", dal: "1999-01-01", al: "2000-01-01" }).risultatoLabel, /2001/);
  assert.match(giorni({ modo: "aggiungi", dal: "2026-01-01", giorni: 0 }).risultatoLabel, /da 1/);
  assert.match(giorni({ modo: "conta", dal: "", al: "2026-01-01" }).risultatoLabel, /iniziale/);
});
