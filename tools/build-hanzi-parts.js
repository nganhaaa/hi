// Rebuild zh/hanzi-parts.js and check lesson-text pinyin.
// Usage: curl -LO https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt
//        node tools/build-hanzi-parts.js dictionary.txt zh
const fs = require("fs");
const path = require("path");
const [dictPath, zhDir] = process.argv.slice(2);
const load = (f) => fs.readFileSync(path.join(zhDir, f), "utf8").replace(/^const /gm, "var ");
eval(load("data.js") + load("texts.js"));
const dict = new Map();
fs.readFileSync(dictPath, "utf8").split("\n").filter(Boolean).forEach((l) => { const o = JSON.parse(l); dict.set(o.character, o); });
const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/ü/g, "v").replace(/ü/g, "v");

// 1) Check dialogue pinyin against per-character readings.
const isHan = (c) => /\p{Script=Han}/u.test(c);
let bad = 0;
for (const [id, dialogs] of Object.entries(LESSON_TEXTS)) {
  dialogs.forEach(([title, lines]) => lines.forEach(([, zh, py]) => {
    const chars = [...zh].filter(isHan);
    let rest = strip(py).replace(/[^a-zv]/g, "");
    const ok = (function match(i, s) {
      if (i === chars.length) return s === "";
      const c = chars[i];
      let readings = (dict.get(c)?.pinyin || []).map(strip);
      if (c === "儿") readings = [...readings, "r"];
      if (c === "一") readings.push("yao");
      return readings.some((r) => s.startsWith(r) && match(i + 1, s.slice(r.length)));
    })(0, rest);
    if (!ok) { bad++; console.log("MISMATCH", id, title, zh, "|", py); }
  }));
}
console.log("lessons with texts:", Object.keys(LESSON_TEXTS).length, "pinyin mismatches:", bad);

// 2) Extract decomposition data for every vocabulary character + its components.
const need = new Set();
const lessons = [...HSK_LESSONS, ...HSK2_LESSONS];
lessons.forEach((l) => l.words.forEach(([h]) => [...h].forEach((c) => need.add(c))));
const out = {};
const queue = [...need];
const depth = new Map(queue.map((c) => [c, 0]));
while (queue.length) {
  const c = queue.shift();
  const o = dict.get(c);
  if (!o || out[c]) continue;
  const e = o.etymology || {};
  out[c] = [o.decomposition, o.radical, (o.pinyin || [])[0] || "", e.type || "", e.semantic || "", e.phonetic || ""];
  if (depth.get(c) < 2) {
    [...o.decomposition].filter((x) => !/[⿰-⿻？]/.test(x)).forEach((x) => {
      if (!depth.has(x)) { depth.set(x, depth.get(c) + 1); queue.push(x); }
    });
  }
}
const missing = [...need].filter((c) => !out[c]);
console.log("vocab chars:", need.size, "entries written:", Object.keys(out).length, "missing:", missing.join("") || "none");
const header = `// Character decompositions for the vocabulary, extracted from Make Me a Hanzi
// (https://github.com/skishore/makemeahanzi) dictionary.txt, which is derived from Unihan and
// CJKlib and licensed under the GNU LGPL v3 (or later).
// char → [IDS decomposition, radical, pinyin, etymology type, semantic part, phonetic part]
`;
const body = "const HANZI_PARTS = {\n" + Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n};\n";
fs.writeFileSync(path.join(zhDir, "hanzi-parts.js"), header + body);
