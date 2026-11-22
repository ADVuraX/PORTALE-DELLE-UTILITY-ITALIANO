/**
 * FESTIVITÀ NAZIONALI — giorni festivi agli effetti civili, con l'anno da cui
 * valgono. Un cambio di legge = questo solo file. In Node è globalThis.FESTIVITA.
 *
 * FONTI (Normattiva, lette il 22/11/2026):
 *  - L. 27/05/1949, n. 260, art. 2: domeniche, 1° gennaio, lunedì dopo Pasqua,
 *    25 aprile, 1° maggio, Assunzione, Ognissanti, Immacolata, Natale, 26 dicembre
 *    (l'articolo elenca anche feste che la L. 54/1977 ha tolto, vedi sotto).
 *  - L. 05/03/1977, n. 54, art. 1: non più festivi Epifania, San Giuseppe,
 *    Ascensione, Corpus Domini, Santi Pietro e Paolo, 2 giugno e 4 novembre.
 *  - D.P.R. 28/12/1985, n. 792, art. 1: Epifania di nuovo festiva (e 29 giugno
 *    per il comune di Roma: festa locale, qui non inclusa).
 *  - L. 20/11/2000, n. 336, art. 1: 2 giugno di nuovo festivo dal 2001.
 *  - L. 08/10/2025, n. 151, art. 1 c. 2 e art. 3 c. 3: 4 ottobre, festa
 *    nazionale di San Francesco d'Assisi, dal 1° gennaio 2026.
 *
 * Il calcolatore copre gli anni dal 2001 (`daAnno`) al 2100 (`finoAnno`).
 */
(function (root) {
  root.FESTIVITA = {
    daAnno: 2001,
    finoAnno: 2100,
    fisse: [
      { mese: 1, giorno: 1, nome: "Capodanno", dal: 2001 },
      { mese: 1, giorno: 6, nome: "Epifania", dal: 2001 },
      { mese: 4, giorno: 25, nome: "Festa della Liberazione", dal: 2001 },
      { mese: 5, giorno: 1, nome: "Festa del lavoro", dal: 2001 },
      { mese: 6, giorno: 2, nome: "Festa della Repubblica", dal: 2001 },
      { mese: 8, giorno: 15, nome: "Assunzione (Ferragosto)", dal: 2001 },
      { mese: 10, giorno: 4, nome: "San Francesco d'Assisi, patrono d'Italia", dal: 2026 },
      { mese: 11, giorno: 1, nome: "Ognissanti", dal: 2001 },
      { mese: 12, giorno: 8, nome: "Immacolata Concezione", dal: 2001 },
      { mese: 12, giorno: 25, nome: "Natale", dal: 2001 },
      { mese: 12, giorno: 26, nome: "Santo Stefano", dal: 2001 },
    ],
    // Mobili: giorni dopo la domenica di Pasqua.
    mobili: [
      { dopoPasqua: 1, nome: "Lunedì dopo Pasqua (Pasquetta)", dal: 2001 },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);
