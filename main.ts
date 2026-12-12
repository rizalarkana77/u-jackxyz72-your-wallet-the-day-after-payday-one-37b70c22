// The wallet speaks the day after payday: sultan yesterday, today
// Rp7.300, a fridge installment receipt, and a saving promise
// broken for the fourth month in a row.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Kemarin aku sultan, sekarang isiku tinggal Rp7.300, struk " +
  "cicilan kulkas, dan janji 'bulan depan nabung' yang sudah " +
  "kau ingkari empat kali.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("line must be one trimmed line");
}
for (const detail of ["Rp7.300", "cicilan kulkas", "empat kali"]) {
  if (!line.includes(detail)) {
    throw new Error(`line must keep its exact wallet detail: ${detail}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
