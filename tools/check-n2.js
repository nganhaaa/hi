// Check the Mimikara N2 data: node tools/check-n2.js
// - every unit file matches the book index (tools/mimikara-n2-wordlist.txt): count, order, reading
// - every sense has a meaning and at least one example marked with {…}
// - furigana: no reading after kana, no compound "word+suffix[suffix-only reading]"
// - exercises: known kinds, gap / underline present, no duplicate options
"use strict";
const fs = require("fs");
const path = require("path");
const ja = (f) => path.join(__dirname, "..", "ja", f);

let src = fs.readFileSync(ja("n2-data.js"), "utf8");
const unitFiles = fs.readdirSync(ja("")).filter((f) => /^n2-u\d+\.js$/.test(f)).sort();
for (const f of unitFiles) src += fs.readFileSync(ja(f), "utf8");
src += fs.readFileSync(ja("n2-exercises.js"), "utf8");
const { N2_UNITS, N2_WORDS, N2_EXERCISES } = new Function(`${src}; return { N2_UNITS, N2_WORDS, N2_EXERCISES };`)();

const book = fs.readFileSync(path.join(__dirname, "mimikara-n2-wordlist.txt"), "utf8")
  .split("\n").filter((l) => /^\d+\|/.test(l)).map((l) => l.split("|"));

const bad = [];
const RUBY = /([一-鿿々〆ヶ]+)\[([^\]]+)\]/g;
let total = 0;
for (const u of N2_UNITS) {
  const words = N2_WORDS[u.id];
  if (!words) continue;
  if (words.length !== u.to - u.from + 1) bad.push(`${u.id}: ${words.length} words, expected ${u.to - u.from + 1}`);
  words.forEach((w, i) => {
    total += 1;
    const no = u.from + i;
    const [kana, kanji] = w;
    const b = book[no - 1];
    const readings = [b ? b[2].trim() : "", ...(b ? b[2].trim().split("・") : [])];
    if (b && !readings.includes(kana)) bad.push(`${no}: reading ${kana} ≠ book ${b[2].trim()} (${b[1]})`);
    const senses = Array.isArray(w[2]) ? w[2] : [[w[2], w[5] || [], Array.isArray(w[6]) ? w[6] : w[6] ? [[w[6], w[7]]] : []]];
    for (const [m, colls, exs] of senses) {
      if (!m) bad.push(`${no} ${kana}: empty meaning`);
      if (!exs.length) bad.push(`${no} ${kana}: sense without example`);
      for (const [s, vi] of exs) {
        if (!/\{[^}]+\}/.test(s)) bad.push(`${no} ${kana}: example without {…}: ${s}`);
        if (!vi) bad.push(`${no} ${kana}: example without Vietnamese`);
      }
      for (const s of [...colls, ...exs.map((e) => e[0]), w[8] || ""]) {
        if (/[ぁ-んァ-ヶー]\[/.test(s)) bad.push(`${no} ${kana}: reading after kana in ${s}`);
        for (const r of s.matchAll(RUBY)) {
          if (kanji && /^[一-鿿々]+$/.test(kanji) && r[1] !== kanji && r[1].startsWith(kanji) && !r[2].startsWith(kana))
            bad.push(`${no} ${kana}: ${r[0]} needs the full reading ${kana}…`);
        }
      }
    }
  });
}
for (const [id, items] of Object.entries(N2_EXERCISES)) {
  for (const [kind, text, opts] of items) {
    if (!["c", "s", "u"].includes(kind)) bad.push(`${id}: unknown kind ${kind}`);
    if (kind === "c" && !text.includes("（　）")) bad.push(`${id}: no gap in ${text}`);
    if (kind === "s" && !/\{[^}]+\}/.test(text)) bad.push(`${id}: no underline in ${text}`);
    if (new Set(opts).size !== opts.length) bad.push(`${id}: duplicate options in ${text}`);
  }
}
const ready = N2_UNITS.filter((u) => N2_WORDS[u.id]).length;
console.log(`${ready}/${N2_UNITS.length} units, ${total}/1160 words, ${Object.values(N2_EXERCISES).flat().length} exercises`);
console.log(bad.length ? bad.join("\n") : "all good");
process.exitCode = bad.length ? 1 : 0;
