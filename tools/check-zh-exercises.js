// Checks zh/exercises.js: shape of every item, duplicate options, characters outside the course
// vocabulary (no pinyin for them), every lesson word used in a sentence, and characters not learnt
// yet at that lesson (warning only).
// Usage: node tools/check-zh-exercises.js
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "zh");
const src = ["data.js", "exercises.js"].map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const { COURSES, HSK_EXERCISES } = new Function(`${src}; return { COURSES, HSK_EXERCISES };`)();

const isHan = (ch) => /\p{Script=Han}/u.test(ch);
const lessons = COURSES.flatMap((c) => c.lessons);
const known = new Set(lessons.flatMap((l) => l.words.flatMap((w) => [...w[0]])));
const numbers = new Set(lessons.filter((l) => l.id === "num").flatMap((l) => l.words.flatMap((w) => [...w[0]])));
let errors = 0;
let warnings = 0;
let total = 0;
const seen = new Set(numbers);
const err = (id, msg) => (errors++, console.log(`✗ ${id}: ${msg}`));

lessons.forEach((lesson) => {
  lesson.words.forEach((w) => [...w[0]].forEach((ch) => seen.add(ch)));
  const items = HSK_EXERCISES[lesson.id];
  if (!items) return err(lesson.id, "chưa có bài tập");
  const context = []; // sentences with the right answer filled in
  items.forEach((it) => {
    total++;
    const [kind] = it;
    const texts = [];
    if ("lcrqte".includes(kind)) {
      const [text, opts, vi] = kind === "e" ? ["", it[1], it[2]] : it.slice(1);
      if (!Array.isArray(opts) || opts.length < 3) err(lesson.id, `ít phương án: ${text || opts}`);
      else if (new Set(opts).size !== opts.length) err(lesson.id, `phương án trùng: ${text || opts}`);
      if (kind === "c" && text.split("（　）").length !== 2) err(lesson.id, `cần đúng một （　）: ${text}`);
      if (typeof vi !== "string") err(lesson.id, `thiếu nghĩa / giải thích: ${text || opts}`);
      // "t" prompts are Vietnamese; only the Chinese options need pinyin.
      texts.push(kind === "t" ? "" : text, ...opts);
      context.push(kind === "c" ? text.replace("（　）", opts[0]) : `${text}${opts[0]}`);
    } else if (kind === "j") {
      const [, passage, statement, truth, vi] = it;
      if (typeof truth !== "boolean" || typeof vi !== "string") err(lesson.id, `sai dạng j: ${passage}`);
      texts.push(passage, statement);
      context.push(passage, statement);
    } else if (kind === "o") {
      const [, chunks, vi, alts = []] = it;
      if (!Array.isArray(chunks) || chunks.length < 2 || typeof vi !== "string") err(lesson.id, `sai dạng o: ${chunks}`);
      if (new Set(chunks).size !== chunks.length) err(lesson.id, `cụm trùng: ${chunks}`);
      alts.forEach((a) => [...a].sort().join("") !== [...chunks.join("")].sort().join("") && err(lesson.id, `thứ tự thay thế khác chữ: ${a}`));
      texts.push(...chunks);
      context.push(chunks.join(""));
    } else err(lesson.id, `dạng lạ: ${kind}`);
    const unknown = new Set();
    const later = new Set();
    texts.join("").split("").filter(isHan).forEach((ch) => {
      if (!known.has(ch)) unknown.add(ch);
      else if (!seen.has(ch)) later.add(ch);
    });
    if (unknown.size) err(lesson.id, `chữ ngoài từ vựng (không có pinyin): ${[...unknown].join(" ")} — ${texts[0]}`);
    if (later.size) (warnings++, console.log(`! ${lesson.id}: chữ chưa học tới bài này: ${[...later].join(" ")} — ${texts[0]}`));
  });
  // Every word of the lesson must appear in at least one sentence (with the right answer filled in).
  const all = context.join("|");
  const missing = lesson.words.map((w) => w[0]).filter((w) => !all.includes(w));
  if (missing.length) err(lesson.id, `từ chưa có trong bài tập: ${missing.join(" ")}`);
});
Object.keys(HSK_EXERCISES).forEach((id) => lessons.some((l) => l.id === id) || err(id, "không có bài này"));
console.log(`${total} câu, ${errors} lỗi, ${warnings} cảnh báo.`);
process.exit(errors ? 1 : 0);
