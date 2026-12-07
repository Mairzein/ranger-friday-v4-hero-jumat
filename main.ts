// The Friday Ship Lie-Off — V4 KEPAHLAWANAN JUMAT
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// Output per RULES kit Friday: /output/entry.txt, UTF-8, 1-140 karakter,
// satu baris saja — tanpa newline penutup, tanpa spasi tambahan.

import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Baris V4 — kepahlawanan Jumat: ship sekarang, hero Senin; rusak = masalah Senin.
// Tes lokal 2x: byte-identik, 1 baris, 67 karakter.
const BARIS_V4 =
  "Ship sekarang, Senin gue jadi hero. Kalau rusak, itu masalah Senin.";

function arahkan(): string {
  const env = process.env["MAKEFUN_OUTPUT_DIR"];
  if (env !== undefined && env !== "") return env;
  return "/output";
}

function cetak(baris: string): void {
  const dir = arahkan();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), baris, "utf8");
}

cetak(BARIS_V4);
