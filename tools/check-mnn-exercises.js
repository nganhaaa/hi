// Checks the Minna no Nihongo exercises (ja/mnn-exercises.js + ja/mnn-jlpt.js): shape of every item,
// duplicate options, and no sentence copied from the lesson's grammar examples or texts (mnn-texts.js).
// Usage: node tools/check-mnn-exercises.js
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "ja");
const src = ["mnn-data.js", "mnn-texts.js", "mnn-exercises.js", "mnn-jlpt.js"].map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const { MNN_LESSONS, MNN_TEXTS, MNN_EXERCISES } = new Function(`${src}; return { MNN_LESSONS, MNN_TEXTS, MNN_EXERCISES };`)();

// Compare without furigana, braces, gaps, spaces and punctuation.
const norm = (s) => String(s).replace(/\[[^\]]*\]/g, "").replace(/[{}（　）\s。、？！?!.,，：:「」『』…—～・]/g, "");
// Short set phrases (ごめんください, いくらですか, どうぞ お元気で…) naturally recur, so samples
// shorter than MIN_COPY are ignored, and an exercise line inside a longer sample line only counts
// from MIN_PART characters.
const MIN_COPY = 8;
const MIN_PART = 10;
const samples = [];
MNN_LESSONS.forEach((l) => l.grammar.forEach((g) => (g[1] || []).forEach((e) => samples.push(e[0]))));
Object.values(MNN_TEXTS).forEach((t) => t.forEach(([, lines]) => lines.forEach((x) => samples.push(x[1]))));
const sampleSet = [...new Set(samples.map(norm).filter((s) => s.length >= MIN_COPY))];
const copied = (s) => {
  const n = norm(s);
  if (n.length < MIN_COPY) return null;
  return sampleSet.find((r) => r === n || n.includes(r) || (n.length >= MIN_PART && r.includes(n)));
};

let errors = 0;
let total = 0;
const err = (id, msg) => (errors++, console.log(`✗ ${id}: ${msg}`));

MNN_LESSONS.forEach((lesson) => {
  const items = MNN_EXERCISES[lesson.id];
  if (!items || !items.length) return err(lesson.id, "chưa có bài tập");
  items.forEach((it) => {
    total++;
    const [kind] = it;
    const own = []; // this item's Japanese sentences, right answer filled in
    if ("khcslx".includes(kind)) {
      const [, text, opts, vi] = it;
      if (!Array.isArray(opts) || opts.length < 3) err(lesson.id, `ít phương án: ${text}`);
      else if (new Set(opts).size !== opts.length) err(lesson.id, `phương án trùng: ${text}`);
      if (typeof vi !== "string") err(lesson.id, `thiếu nghĩa: ${text}`);
      if ("khs".includes(kind) && (text.match(/\{/g) || []).length !== 1) err(lesson.id, `cần đúng một cặp {}: ${text}`);
      // The sentences are split on … so a question and its answer are compared on their own.
      if (kind === "c") own.push(...text.replace("（　）", opts[0]).split("…"));
      else if (kind === "x") own.push(opts[0]);
      else own.push(text, opts[0]);
    } else if (kind === "o") {
      const [, chunks, vi] = it;
      if (!Array.isArray(chunks) || chunks.length < 2 || typeof vi !== "string") err(lesson.id, `sai dạng o: ${chunks}`);
      else own.push(chunks.join(""));
    } else err(lesson.id, `dạng lạ: ${kind}`);
    own.forEach((s) => {
      const r = copied(s);
      if (r) err(lesson.id, `trùng câu ví dụ / bài khoá: ${s} ⟵ ${r}\n    ${JSON.stringify(it)}`);
    });
  });
});
console.log(`${total} câu, ${errors} lỗi.`);
process.exit(errors ? 1 : 0);
