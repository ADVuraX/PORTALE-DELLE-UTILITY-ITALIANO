/**
 * GIORNI LAVORATIVI — funzione pura. Festività in /assets/js/data/festivita.js.
 *
 * Due modi:
 *  - «conta»: giorni lavorativi fra due date, estremi compresi;
 *  - «aggiungi»: la data che si raggiunge contando N giorni lavorativi a
 *    partire dal giorno dopo la data iniziale (come per una scadenza).
 * Lavorativi = lunedì–venerdì (o lunedì–sabato), tolte le festività nazionali
 * e, se indicata, la festa del patrono. Pasqua con l'algoritmo gregoriano
 * «anonimo» (Meeus/Jones/Butcher); i test lo confrontano con quello di Oudin.
 * Ore: 40 settimanali (D.Lgs. 66/2003, art. 3) → 8 al giorno su cinque giorni.
 */
(function (root) {
  var GIORNO = 86400000;
  var SETTIMANA = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio",
    "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var MAX_GIORNI = 3000;

  /** Domenica di Pasqua (calendario gregoriano): [mese 1–12, giorno]. */
  function pasqua(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = ((h + l - 7 * m + 114) % 31) + 1;
    return [mese, giorno];
  }

  /** Mappa "aaaa-mm-gg" → nome della festa, per un anno. */
  function festeAnno(F, y, patrono) {
    var out = {};
    F.fisse.forEach(function (f) { if (y >= f.dal) out[iso(Date.UTC(y, f.mese - 1, f.giorno) / GIORNO)] = f.nome; });
    var p = pasqua(y), dp = Date.UTC(y, p[0] - 1, p[1]) / GIORNO;
    F.mobili.forEach(function (f) { if (y >= f.dal) out[iso(dp + f.dopoPasqua)] = f.nome; });
    if (patrono) {
      var t = Date.UTC(y, patrono.mese - 1, patrono.giorno) / GIORNO;
      var k = iso(t);
      // 29 febbraio negli anni non bisestili: la data non esiste, nessuna festa.
      if (new Date(t * GIORNO).getUTCMonth() === patrono.mese - 1 && !out[k]) out[k] = "Festa del patrono";
    }
    return out;
  }

  function calcolaGiorniLavorativi(input) {
    var F = root.FESTIVITA;
    var modo = input.modo === "aggiungi" ? "aggiungi" : "conta";
    var sabato = input.sabato === true || input.sabato === "true";
    var patrono = null;
    if (input.patrono === true || input.patrono === "true") {
      var pg = Math.floor(Number(input.patronoGiorno)), pm = Math.floor(Number(input.patronoMese));
      if (pg >= 1 && pg <= 31 && pm >= 1 && pm <= 12) patrono = { giorno: pg, mese: pm };
    }
    var vuoto = { risultato: "—", calendario: "—", weekend: "—", festivi: "—", ore: NaN, elenco: "—", lavorativi: NaN };
    var dal = giorno(input.dal);
    if (dal === null) { vuoto.risultatoLabel = "Indica la data iniziale"; return vuoto; }

    var anniCache = {};
    function festa(t) {
      var y = new Date(t * GIORNO).getUTCFullYear();
      if (!anniCache[y]) anniCache[y] = festeAnno(F, y, patrono);
      return anniCache[y][iso(t)];
    }
    function lavorativo(t) {
      var dow = new Date(t * GIORNO).getUTCDay();
      if (dow === 0 || (dow === 6 && !sabato)) return false;
      return !festa(t);
    }
    function fuoriRange(t) {
      var y = new Date(t * GIORNO).getUTCFullYear();
      return y < F.daAnno || y > F.finoAnno;
    }

    var inizio, fine, n = 0;
    if (modo === "conta") {
      var al = giorno(input.al);
      if (al === null) { vuoto.risultatoLabel = "Indica la data finale"; return vuoto; }
      if (al < dal) { vuoto.risultatoLabel = "La data finale deve venire dopo quella iniziale"; return vuoto; }
      if (al - dal > 40000) { vuoto.risultatoLabel = "Intervallo troppo lungo: al massimo un centinaio di anni"; return vuoto; }
      inizio = dal; fine = al;
      if (fuoriRange(inizio) || fuoriRange(fine)) { vuoto.risultatoLabel = "Il calcolatore copre gli anni dal " + F.daAnno + " al " + F.finoAnno; return vuoto; }
      for (var t = inizio; t <= fine; t++) if (lavorativo(t)) n++;
    } else {
      var richiesti = Math.floor(Number(input.giorni));
      if (!(richiesti >= 1) || richiesti > MAX_GIORNI) { vuoto.risultatoLabel = "Indica da 1 a " + MAX_GIORNI + " giorni lavorativi"; return vuoto; }
      if (fuoriRange(dal)) { vuoto.risultatoLabel = "Il calcolatore copre gli anni dal " + F.daAnno + " al " + F.finoAnno; return vuoto; }
      inizio = dal + 1; t = dal;
      while (n < richiesti) {
        t++;
        if (fuoriRange(t)) { vuoto.risultatoLabel = "Il calcolatore copre gli anni dal " + F.daAnno + " al " + F.finoAnno; return vuoto; }
        if (lavorativo(t)) n++;
      }
      fine = t;
    }

    // Riepilogo del periodo [inizio, fine].
    var weekend = 0, feste = [], festeFeriali = 0;
    for (var s = inizio; s <= fine; s++) {
      var dow = new Date(s * GIORNO).getUTCDay();
      var libero = dow === 0 || (dow === 6 && !sabato);
      if (libero) weekend++;
      var nome = festa(s);
      if (nome) {
        if (!libero) festeFeriali++;
        feste.push(it(s) + " " + SETTIMANA[dow] + " – " + nome + (libero ? (dow === 0 ? ", cade di domenica" : ", cade di sabato") : ""));
      }
    }
    var calendario = fine - inizio + 1;
    var out = {
      lavorativi: n,
      calendario: calendario + (calendario === 1 ? " giorno" : " giorni") + " (dal " + it(inizio) + " al " + it(fine) + ")",
      weekend: weekend + (sabato ? (weekend === 1 ? " domenica" : " domeniche") : " fra sabati e domeniche"),
      festivi: festeFeriali + " festività in giorni feriali",
      ore: sabato ? NaN : n * 8,
      elenco: feste.length ? feste.join("\n") : "Nessuna festività nel periodo",
    };
    if (modo === "conta") {
      out.risultato = String(n);
      out.risultatoLabel = n === 1 ? "Giorno lavorativo" : "Giorni lavorativi";
    } else {
      out.risultato = SETTIMANA[new Date(fine * GIORNO).getUTCDay()] + " " + new Date(fine * GIORNO).getUTCDate() + " " + MESI[new Date(fine * GIORNO).getUTCMonth()] + " " + new Date(fine * GIORNO).getUTCFullYear();
      out.risultatoLabel = "Data dopo " + n + (n === 1 ? " giorno lavorativo" : " giorni lavorativi");
      out.data = iso(fine);
    }
    return out;
  }

  function giorno(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]), d = new Date(t);
    if (d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
    return t / GIORNO;
  }
  function iso(n) { return new Date(n * GIORNO).toISOString().slice(0, 10); }
  function it(n) { var p = iso(n).split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }

  calcolaGiorniLavorativi.pasqua = pasqua; // per i test
  if (typeof registerCalculator === "function") {
    registerCalculator("giorni-lavorativi-v1", calcolaGiorniLavorativi);
  }
})(typeof window !== "undefined" ? window : globalThis);
