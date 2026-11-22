/**
 * ICONE DEL SITO — genera public/favicon.ico (16, 32, 48 px) e
 * public/apple-touch-icon.png (180 px) dalla stessa geometria di
 * public/favicon.svg: quadrato petrolio con l'angolo tagliato e la «U» chiara.
 *
 *   npm run favicon
 *
 * Nessuna dipendenza: la forma si disegna pixel per pixel con 8×8 campioni per
 * pixel (bordi sfumati), il PNG si codifica con zlib di Node e l'ICO contiene
 * i PNG. Va rilanciato solo se cambia il disegno di favicon.svg.
 * Senza /favicon.ico Googlebot e i browser ricevono un 404 (statistiche di
 * scansione di Search Console, novembre 2026).
 */
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PETROLIO = [0x0b, 0x55, 0x60], CARTA = [0xf4, 0xf1, 0xe9];

// Geometria di favicon.svg (viewBox 64×64).
const dentroForma = (x, y) => x >= 0 && x <= 64 && y >= 0 && y <= 64 && !(x > 50 && y < x - 50);
function dentroU(x, y) {
  const r = 3.5; // metà dello spessore 7, estremi tagliati
  if (y >= 16 && y <= 36 && (Math.abs(x - 18) <= r || Math.abs(x - 46) <= r)) return true;
  if (y >= 36) { const d = Math.hypot(x - 32, y - 36); return Math.abs(d - 14) <= r; }
  return false;
}

/** RGBA del lato `n`; `sfondo` riempie gli angoli trasparenti (icona Apple, opaca). */
function disegna(n, sfondo) {
  const px = Buffer.alloc(n * n * 4), S = 8;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let forma = 0, u = 0;
    for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) {
      const x = (i + (a + 0.5) / S) * 64 / n, y = (j + (b + 0.5) / S) * 64 / n;
      if (dentroForma(x, y)) { forma++; if (dentroU(x, y)) u++; }
    }
    const tot = S * S, k = (j * n + i) * 4;
    const af = forma / tot; // copertura della forma
    const rgb = [0, 1, 2].map((c) => (forma ? (PETROLIO[c] * (forma - u) + CARTA[c] * u) / forma : 0));
    if (sfondo) {
      for (let c = 0; c < 3; c++) px[k + c] = Math.round(rgb[c] * af + sfondo[c] * (1 - af));
      px[k + 3] = 255;
    } else {
      for (let c = 0; c < 3; c++) px[k + c] = Math.round(rgb[c]);
      px[k + 3] = Math.round(af * 255);
    }
  }
  return px;
}

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function blocco(tipo, dati) {
  const t = Buffer.from(tipo, "ascii"), len = Buffer.alloc(4), crc = Buffer.alloc(4);
  len.writeUInt32BE(dati.length); crc.writeUInt32BE(crc32(Buffer.concat([t, dati])));
  return Buffer.concat([len, t, dati, crc]);
}
function png(n, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(n, 0); ihdr.writeUInt32BE(n, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8 bit, RGBA
  const righe = Buffer.alloc((n * 4 + 1) * n);
  for (let j = 0; j < n; j++) rgba.copy(righe, j * (n * 4 + 1) + 1, j * n * 4, (j + 1) * n * 4);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    blocco("IHDR", ihdr), blocco("IDAT", deflateSync(righe, { level: 9 })), blocco("IEND", Buffer.alloc(0)),
  ]);
}
function ico(immagini) {
  const testa = Buffer.alloc(6 + 16 * immagini.length);
  testa.writeUInt16LE(0, 0); testa.writeUInt16LE(1, 2); testa.writeUInt16LE(immagini.length, 4);
  let offset = testa.length;
  immagini.forEach(({ n, dati }, i) => {
    const e = 6 + 16 * i;
    testa[e] = n; testa[e + 1] = n; testa.writeUInt16LE(1, e + 4); testa.writeUInt16LE(32, e + 6);
    testa.writeUInt32LE(dati.length, e + 8); testa.writeUInt32LE(offset, e + 12);
    offset += dati.length;
  });
  return Buffer.concat([testa, ...immagini.map((x) => x.dati)]);
}

const lati = [16, 32, 48];
writeFileSync(path.join(ROOT, "public", "favicon.ico"), ico(lati.map((n) => ({ n, dati: png(n, disegna(n)) }))));
writeFileSync(path.join(ROOT, "public", "apple-touch-icon.png"), png(180, disegna(180, CARTA)));
console.log("✓ public/favicon.ico (16, 32, 48) e public/apple-touch-icon.png (180)");
