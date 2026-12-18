"use strict";

// Lessons, exercises and vocabulary trainers for HSK Standard Course 1–2, lesson by lesson.

// ---------- State & refs ----------

const state = {
  scope: "lesson",          // "lesson" = the lesson picked in the bar, "multi" = several lessons, "custom" = hand-picked words
  course: COURSES[0].id,
  lesson: COURSES[0].lessons[0].id, // a lesson id, or "all" for the whole course
  lessons: new Set(),       // lessons ticked in "multi" mode
  custom: new Set(),
  single: true,
  multi: true,
  strictTone: true,
  showHv: true,
  pool: []
};

const $ = (id) => document.getElementById(id);
const refs = {
  scope: [...document.querySelectorAll('input[name="scope"]')],
  courseSwitch: $("courseSwitch"),
  lessonSelect: $("lessonSelect"),
  lessonPrev: $("lessonPrev"),
  lessonNext: $("lessonNext"),
  lessonNow: $("lessonNow"),
  multiCourse: $("multiCourse"),
  lessonPickerWrap: $("lessonPickerWrap"),
  lessonPicker: $("lessonPicker"),
  lessonAll: $("lessonAll"),
  lessonNone: $("lessonNone"),
  listBody: $("listBody"),
  customPickerWrap: $("customPickerWrap"),
  customPicker: $("customPicker"),
  toggleSingle: $("toggleSingle"),
  toggleMulti: $("toggleMulti"),
  toggleStrictTone: $("toggleStrictTone"),
  toggleHv: $("toggleHv"),
  poolStats: $("poolStats"),
  tabs: [...document.querySelectorAll(".tab")],
  tabBodies: [...document.querySelectorAll(".tabBody")],

  inputMode: $("inputMode"),
  inputNextBtn: $("inputNextBtn"),
  inputPrompt: $("inputPrompt"),
  inputStreak: $("inputStreak"),
  inputStreakCount: $("inputStreakCount"),
  inputShowMeaning: $("inputShowMeaning"),
  inputMeaning: $("inputMeaning"),
  inputForm: $("inputForm"),
  inputAnswer: $("inputAnswer"),
  inputRevealBtn: $("inputRevealBtn"),
  inputPreview: $("inputPreview"),
  inputFeedback: $("inputFeedback"),

  chooseMode: $("chooseMode"),
  chooseNextBtn: $("chooseNextBtn"),
  choosePrompt: $("choosePrompt"),
  chooseSpeak: $("chooseSpeak"),
  chooseOptions: $("chooseOptions"),
  chooseFeedback: $("chooseFeedback"),
  chooseStreak: $("chooseStreak"),
  chooseStreakCount: $("chooseStreakCount"),

  flashFront: $("flashFront"),
  flashNextBtn: $("flashNextBtn"),
  flashCard: $("flashCard"),
  flashFrontFace: $("flashFrontFace"),
  flashBackFace: $("flashBackFace"),
  flashSpeak: $("flashSpeak"),

  toneShowHanzi: $("toneShowHanzi"),
  toneNextBtn: $("toneNextBtn"),
  tonePlay: $("tonePlay"),
  toneWord: $("toneWord"),
  toneStreak: $("toneStreak"),
  toneStreakCount: $("toneStreakCount"),
  toneSyllables: $("toneSyllables"),
  toneCheck: $("toneCheck"),
  toneFeedback: $("toneFeedback"),


  typingTime: $("typingTime"),
  typingWpm: $("typingWpm"),
  typingCorrect: $("typingCorrect"),
  typingWrong: $("typingWrong"),
  typingBest: $("typingBest"),
  typingStrip: $("typingStrip"),
  typingInput: $("typingInput"),
  typingRestart: $("typingRestart"),
  typingShowPinyin: $("typingShowPinyin"),
  typingResult: $("typingResult"),

  writePrev: $("writePrev"),
  writeChar: $("writeChar"),
  writeNext: $("writeNext"),
  writeRandom: $("writeRandom"),
  writeMode: $("writeMode"),
  writeSize: $("writeSize"),
  writeEraser: $("writeEraser"),
  writeUndo: $("writeUndo"),
  writeClear: $("writeClear"),
  writeBoard: $("writeBoard"),
  writeGuide: $("writeGuide"),
  writeCanvas: $("writeCanvas"),
  writePinyin: $("writePinyin"),
  writePeek: $("writePeek"),
  writeGrade: $("writeGrade"),
  writeMeaning: $("writeMeaning"),
  writeResult: $("writeResult"),
  writeTally: $("writeTally"),
  writeHint: $("writeHint"),

  drillBody: $("drillBody"),
  drillPinyin: $("drillPinyin"),
  drillJudgeText: $("drillJudgeText")
};

// ---------- Helpers ----------

function wordSummary(word) {
  const hv = state.showHv ? ` · HV: ${word.hv}` : "";
  return [hanziSpan(word.hanzi), ` ${word.display} – ${word.meaning}${hv}`];
}

// ---------- Filters ----------

const lessonLabel = (lesson) =>
  `${courseById.get(lesson.course).short} · ${lesson.no ? `Bài ${lesson.no} · ${lesson.title}` : lesson.titleVi}`;
const courseLessons = (id = state.course) => ALL_LESSONS.filter((l) => l.course === id);
const wordCount = (lessons) => lessons.reduce((n, l) => n + l.words.length, 0);
const lessonName = (lesson) => (lesson.no ? `Bài ${lesson.no}` : "Bổ sung");

// Remember the last course / lesson between visits.
const SAVE_KEY = "hanziVocabLast";
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}
function save() {
  try {
    const saved = loadSaved();
    saved.course = state.course;
    saved.lessonByCourse = { ...(saved.lessonByCourse || {}), [state.course]: state.lesson };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
  } catch {
    /* storage unavailable */
  }
}

function buildCourseSwitch() {
  refs.courseSwitch.replaceChildren(
    ...COURSES.map((course) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "courseBtn";
      b.setAttribute("role", "tab");
      b.dataset.course = course.id;
      const big = document.createElement("strong");
      big.textContent = course.short;
      const zh = document.createElement("span");
      zh.className = "hz";
      zh.textContent = course.zh;
      const meta = document.createElement("small");
      meta.textContent = `${course.lessons.filter((l) => l.no).length} bài · ${wordCount(course.lessons)} từ`;
      b.append(big, zh, meta);
      b.addEventListener("click", () => setCourse(course.id));
      return b;
    })
  );
}

function setCourse(id, lesson) {
  const changed = id !== state.course;
  state.course = id;
  const remembered = loadSaved().lessonByCourse?.[id];
  const valid = (l) => l === "all" || courseLessons(id).some((x) => x.id === l);
  state.lesson = lesson && valid(lesson) ? lesson : remembered && valid(remembered) ? remembered : courseLessons(id)[0].id;
  if (changed || !state.lessons.size) state.lessons = new Set([state.lesson === "all" ? courseLessons(id)[0].id : state.lesson]);
  if (state.scope === "custom" && changed) setScope("lesson", false);
  [...refs.courseSwitch.children].forEach((b) => {
    const on = b.dataset.course === id;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  buildLessonSelect();
  buildLessonPicker();
  refreshPool();
}

function buildLessonSelect() {
  const lessons = courseLessons();
  const course = courseById.get(state.course);
  refs.lessonSelect.replaceChildren(
    ...lessons.map((l) => new Option(`${lessonName(l)} · ${l.title} — ${l.titleVi} (${l.words.length} từ)`, l.id)),
    new Option(`★ Cả giáo trình ${course.short} (${wordCount(lessons)} từ)`, "all")
  );
  refs.lessonSelect.value = state.lesson;
}

function setLesson(id) {
  state.lesson = id;
  refs.lessonSelect.value = id;
  setScope("lesson", false);
  refreshPool();
}

function stepLesson(delta) {
  const ids = courseLessons().map((l) => l.id);
  const i = state.lesson === "all" ? (delta > 0 ? -1 : ids.length) : ids.indexOf(state.lesson);
  const next = ids[i + delta];
  if (next) setLesson(next);
}

function setScope(scope, refresh = true) {
  state.scope = scope;
  refs.scope.forEach((r) => (r.checked = r.value === scope));
  refs.lessonPickerWrap.classList.toggle("hidden", scope !== "multi");
  refs.customPickerWrap.classList.toggle("hidden", scope !== "custom");
  if (refresh) refreshPool();
}

function buildLessonPicker() {
  refs.multiCourse.textContent = courseById.get(state.course).short;
  refs.lessonPicker.replaceChildren(
    ...courseLessons().map((lesson) => {
      const label = document.createElement("label");
      label.className = "lessonChip";
      label.title = `${lessonName(lesson)} · ${lesson.title} – ${lesson.titleVi}`;
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = lesson.id;
      box.checked = state.lessons.has(lesson.id);
      box.addEventListener("change", () => {
        box.checked ? state.lessons.add(lesson.id) : state.lessons.delete(lesson.id);
        refreshPool();
      });
      const text = document.createElement("span");
      text.textContent = lesson.no || "0–10";
      label.append(box, text);
      return label;
    })
  );
}

function setLessons(ids) {
  state.lessons = new Set(ids);
  [...refs.lessonPicker.querySelectorAll("input")].forEach((b) => (b.checked = state.lessons.has(b.value)));
  refreshPool();
}

function buildCustomPicker() {
  refs.customPicker.replaceChildren(
    ...ALL_LESSONS.map((lesson) => {
      const group = document.createElement("optgroup");
      group.label = lessonLabel(lesson);
      ALL_WORDS.filter((w) => w.lesson === lesson.id).forEach((w) => {
        const opt = document.createElement("option");
        opt.value = w.id;
        opt.textContent = `${w.hanzi}  ${w.display} – ${w.meaning}`;
        opt.selected = state.custom.has(w.id);
        group.appendChild(opt);
      });
      return group;
    })
  );
}

function renderLessonNow(pool) {
  const course = courseById.get(state.course);
  const ids = courseLessons().map((l) => l.id);
  refs.lessonPrev.disabled = state.scope !== "lesson" || state.lesson === ids[0];
  refs.lessonNext.disabled = state.scope !== "lesson" || state.lesson === ids[ids.length - 1] || state.lesson === "all";
  let text;
  if (state.scope === "custom") {
    text = `Đang luyện ${pool.length} từ tự chọn`;
  } else if (state.scope === "multi") {
    const picked = courseLessons().filter((l) => state.lessons.has(l.id));
    text = picked.length
      ? `Đang ôn ${picked.length} bài của ${course.short}: ${picked.map((l) => l.no || "0–10").join(", ")} · ${pool.length} từ`
      : `Chưa chọn bài nào để ôn — tick các bài ở khung bên trái`;
  } else if (state.lesson === "all") {
    text = `Đang học cả giáo trình ${course.name} · ${pool.length} từ`;
  } else {
    const l = lessonById.get(state.lesson);
    const n = courseLessons().filter((x) => x.no).length;
    text = `${course.short} · ${l.no ? `Bài ${l.no}/${n}` : "Bổ sung"} — ${l.title} · ${l.titleVi} · ${pool.length} từ`;
  }
  refs.lessonNow.textContent = text;
  refs.lessonSelect.disabled = state.scope === "custom";
}

function refreshPool() {
  let pool = ALL_WORDS.filter((w) => (w.chars.length === 1 ? state.single : state.multi));
  if (state.scope === "custom") pool = pool.filter((w) => state.custom.has(w.id));
  else if (state.scope === "multi") pool = pool.filter((w) => w.course === state.course && state.lessons.has(w.lesson));
  else if (state.lesson === "all") pool = pool.filter((w) => w.course === state.course);
  else pool = pool.filter((w) => w.lesson === state.lesson);
  state.pool = pool;
  save();

  const chars = new Set(pool.flatMap((w) => w.chars));
  refs.poolStats.textContent = pool.length
    ? `${pool.length} từ · ${chars.size} chữ Hán khác nhau (tất cả giáo trình: ${ALL_WORDS.length} từ).`
    : "Chưa có từ nào. Hãy chọn bài / từ.";
  renderLessonNow(pool);
  renderWordList();
  renderDrills();

  syncWriteChars();
  if (!typing.startedAt) resetTyping(false);
  renderCurrentTab();
}

// ---------- Tab: Bài học ----------

const lessonView = { pinyin: true, meaning: true, playing: null };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function collapsible(title, open = true) {
  const d = el("details", "lessonPart");
  d.open = open;
  d.appendChild(el("summary", "", title));
  return d;
}

// Read a list of sentences aloud one after another, highlighting the current one.
function playLines(lines, nodes, btn) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  if (lessonView.playing === btn) {
    lessonView.playing = null;
    btn.textContent = "▶ Nghe cả đoạn";
    nodes.forEach((n) => n.classList.remove("playing"));
    return;
  }
  if (lessonView.playing) lessonView.playing.textContent = "▶ Nghe cả đoạn";
  lessonView.playing = btn;
  btn.textContent = "■ Dừng";
  lines.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    if (zhVoice) u.voice = zhVoice;
    u.rate = 0.8;
    u.onstart = () => nodes.forEach((n, j) => n.classList.toggle("playing", j === i));
    u.onend = () => {
      if (i !== lines.length - 1) return;
      nodes.forEach((n) => n.classList.remove("playing"));
      if (lessonView.playing === btn) {
        lessonView.playing = null;
        btn.textContent = "▶ Nghe cả đoạn";
      }
    };
    speechSynthesis.speak(u);
  });
}

function renderTexts(lesson) {
  const part = collapsible(`Bài khoá (${lesson.texts.length} đoạn hội thoại)`);
  lesson.texts.forEach(([title, lines], k) => {
    const box = el("div", "dialogue");
    const head = el("div", "dialogueHead");
    head.appendChild(el("strong", "", `Đoạn ${k + 1} · ${title}`));
    const play = el("button", "ghost playAll", "▶ Nghe cả đoạn");
    play.type = "button";
    head.appendChild(play);
    box.appendChild(head);
    const nodes = lines.map(([who, zh, py, vi]) => {
      const line = el("button", `dLine ${who === "A" ? "left" : "right"}`);
      line.type = "button";
      line.title = "Bấm để nghe câu này";
      line.appendChild(el("span", "who", who));
      const body = el("span", "dBody");
      body.appendChild(el("span", "hz dZh", zh));
      body.appendChild(el("span", "dPy", py));
      body.appendChild(el("span", "dVi", vi));
      line.appendChild(body);
      line.addEventListener("click", () => speak(zh, line));
      box.appendChild(line);
      return line;
    });
    play.addEventListener("click", () => playLines(lines.map((l) => l[1]), nodes, play));
    part.appendChild(box);
  });
  return part;
}

function renderLessonNotes(lesson) {
  const part = collapsible("Ngữ pháp & mẫu câu", false);
  const box = el("div", "lessonNotes");
  if (lesson.grammar?.length) {
    const g = el("div", "ruleBox");
    g.appendChild(el("h4", "", "Ngữ pháp & điểm chính"));
    const ul = el("ul");
    lesson.grammar.forEach((t) => ul.appendChild(el("li", "", t)));
    g.appendChild(ul);
    box.appendChild(g);
  }
  if (lesson.sentences?.length) {
    const g = el("div", "ruleBox");
    g.appendChild(el("h4", "", "Mẫu câu (bấm để nghe)"));
    lesson.sentences.forEach(([zh, py, vi]) => {
      const b = el("button", "sentence");
      b.type = "button";
      b.append(el("span", "hz sZh", zh), el("span", "sPy", py), el("span", "sVi", vi));
      b.addEventListener("click", () => speak(zh, b));
      g.appendChild(b);
    });
    box.appendChild(g);
  }
  part.appendChild(box);
  return part;
}

// ----- Character breakdown (bộ thủ / thành phần ghép thành chữ) -----

const radicalByForm = new Map();
if (typeof RADICALS !== "undefined") {
  [...RADICALS.filter((r) => r.common), ...RADICALS].forEach((r) =>
    r.forms.forEach((f) => radicalByForm.has(f) || radicalByForm.set(f, r))
  );
}
const charReading = new Map(ALL_CHARS.map((c) => [c.char, c]));
const IDC_NAMES = {
  "⿰": "ghép trái – phải",
  "⿱": "ghép trên – dưới",
  "⿲": "ghép trái – giữa – phải",
  "⿳": "ghép trên – giữa – dưới",
  "⿴": "bao quanh",
  "⿵": "bao ba phía (mở dưới)",
  "⿶": "bao ba phía (mở trên)",
  "⿷": "bao ba phía (mở phải)",
  "⿸": "bao góc trên – trái",
  "⿹": "bao góc trên – phải",
  "⿺": "bao góc dưới – trái",
  "⿻": "chồng lên nhau"
};

// Parse an IDS string into a tree: { idc, parts: [...] } or a single character.
function parseIds(ids) {
  let i = 0;
  const chars = [...ids];
  const node = () => {
    const c = chars[i++];
    if (!c) return null;
    if (!IDC_NAMES[c]) return c;
    const n = c === "⿲" || c === "⿳" ? 3 : 2;
    const parts = [];
    for (let k = 0; k < n; k += 1) parts.push(node());
    return { idc: c, parts };
  };
  return node();
}

const leaves = (t) => (!t ? [] : typeof t === "string" ? [t] : t.parts.flatMap(leaves));
const partInfo = (c) => (typeof HANZI_PARTS !== "undefined" ? HANZI_PARTS[c] : null);

function readingOf(c) {
  return charReading.get(c)?.pinyin || partInfo(c)?.[2] || "";
}

function componentChip(c, role) {
  const chip = el("span", "partChip");
  if (c === "？") {
    chip.classList.add("unknown");
    chip.appendChild(el("span", "hz pGlyph", "？"));
    chip.appendChild(el("small", "", "nét / phần không tách được"));
    return chip;
  }
  chip.appendChild(el("span", "hz pGlyph", c));
  const r = radicalByForm.get(c);
  const lines = [];
  if (r) {
    chip.classList.add("isRadical");
    lines.push(`Bộ ${r.hv} · ${r.mean}`);
  } else {
    const read = readingOf(c);
    const known = charReading.get(c);
    if (read) lines.push(known ? `${read} · ${known.word.chars.length === 1 ? known.word.meaning : "chữ đã học"}` : read);
    const sub = partInfo(c);
    const subLeaves = sub ? leaves(parseIds(sub[0])).filter((x) => x !== "？") : [];
    if (subLeaves.length > 1) lines.push(`= ${subLeaves.join(" + ")}`);
  }
  if (role) lines.push(role);
  lines.forEach((t, i) => chip.appendChild(el("small", i === lines.length - 1 && role ? "role" : "", t)));
  return chip;
}

function renderCharBreakdown(ch) {
  const box = el("div", "charBreak");
  const info = partInfo(ch);
  const head = el("div", "cbHead");
  const big = el("button", "hz cbChar", ch);
  big.type = "button";
  big.title = "Nghe";
  big.addEventListener("click", () => speak(ch, big));
  head.appendChild(big);
  const meta = el("div", "cbMeta");
  meta.appendChild(el("strong", "", readingOf(ch)));
  const tree = info ? parseIds(info[0]) : null;
  const asRadical = radicalByForm.get(ch);
  let layout;
  if (!info) layout = "Chưa có dữ liệu tách chữ";
  else if (typeof tree === "string" || info[0] === "？") layout = "Chữ đơn thể (không ghép từ phần nhỏ hơn)";
  else layout = `Cấu tạo: ${IDC_NAMES[tree.idc]}`;
  meta.appendChild(el("span", "", layout));
  if (info?.[3] === "pictographic") meta.appendChild(el("span", "", "Chữ tượng hình"));
  if (info?.[3] === "ideographic") meta.appendChild(el("span", "", "Chữ hội ý (ghép nghĩa)"));
  if (info?.[3] === "pictophonetic") meta.appendChild(el("span", "", "Chữ hình thanh (một phần chỉ nghĩa, một phần gợi âm)"));
  head.appendChild(meta);
  box.appendChild(head);

  if (tree && typeof tree !== "string") {
    const parts = el("div", "cbParts");
    tree.parts.forEach((p, i) => {
      if (i) parts.appendChild(el("span", "plus", "+"));
      const group = leaves(p);
      // A nested sub-structure is shown as its leaves.
      const holder = group.length > 1 ? el("span", "partGroup") : parts;
      group.forEach((c, j) => {
        if (j) holder.appendChild(el("span", "plus small", "+"));
        const role = c === info[4] ? "→ phần chỉ nghĩa" : c === info[5] ? "→ phần gợi âm" : "";
        holder.appendChild(componentChip(c, role));
      });
      if (holder !== parts) parts.appendChild(holder);
    });
    box.appendChild(parts);
  }

  const notes = [];
  const r = info && radicalByForm.get(info[1]);
  if (asRadical) notes.push(`Bản thân chữ này là bộ ${asRadical.hv} (${asRadical.mean}), bộ số ${asRadical.no}.`);
  else if (r) notes.push(`Bộ thủ tra từ điển: ${info[1]} – bộ ${r.hv} (${r.mean}).`);
  else if (info?.[1]) notes.push(`Bộ thủ tra từ điển: ${info[1]}.`);
  notes.forEach((t) => box.appendChild(el("p", "cbNote", t)));
  return box;
}

function renderWordDetails(w) {
  const wrap = el("div", "wordParts");
  wrap.appendChild(el("p", "hint", w.chars.length > 1 ? `Từ ${w.hanzi} gồm ${w.chars.length} chữ:` : "Cấu tạo chữ:"));
  w.chars.forEach((ch) => wrap.appendChild(renderCharBreakdown(ch)));
  return wrap;
}

function renderWordItem(w) {
  const item = el("details", "wordItem");
  const row = el("summary", "wordRow");
  const c1 = el("span", "hz wHz", w.hanzi);
  row.append(c1, el("span", "wPy", w.display), el("span", "wMean", w.meaning), el("span", "wHv", state.showHv ? w.hv : ""));
  const sp = el("button", "ghost wSpeak", "🔊");
  sp.type = "button";
  sp.title = "Nghe";
  sp.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    speak(w.hanzi, row);
  });
  row.appendChild(sp);
  item.appendChild(row);
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    if (!item.querySelector(".wordParts")) item.appendChild(renderWordDetails(w));
    speak(w.hanzi, row);
  });
  return item;
}

function renderWordList() {
  const body = refs.listBody;
  body.replaceChildren();
  body.classList.toggle("hidePinyin", !lessonView.pinyin);
  body.classList.toggle("hideMeaning", !lessonView.meaning);
  if (!state.pool.length) {
    body.textContent = "Không có từ nào theo bộ lọc.";
    return;
  }
  const lessons = ALL_LESSONS.filter((l) => state.pool.some((w) => w.lesson === l.id));
  lessons.forEach((lesson) => {
    const words = state.pool.filter((w) => w.lesson === lesson.id);
    const section = el("section", "lessonBlock");
    const h = el("h3");
    h.append(
      hanziSpan(`${courseById.get(lesson.course).short} · ${lesson.no ? `Bài ${lesson.no} · ${lesson.title}` : lesson.title}`),
      el("small", "", lesson.titleVi)
    );
    section.appendChild(h);
    // With several lessons on screen, keep only the first one expanded.
    const many = lessons.length > 1;
    if (lesson.texts.length) {
      const t = renderTexts(lesson);
      t.open = !many || lesson === lessons[0];
      section.appendChild(t);
    }
    section.appendChild(renderLessonNotes(lesson));
    const vocab = collapsible(`Từ vựng (${words.length}) — bấm vào từ để xem bộ thủ ghép thành chữ`, !many || lesson === lessons[0]);
    const table = el("div", "wordTable");
    words.forEach((w) => table.appendChild(renderWordItem(w)));
    vocab.appendChild(table);
    section.appendChild(vocab);
    body.appendChild(section);
  });
}

// ---------- Tab: Bài tập ----------

// Section order on screen: vocabulary → listening → reading / grammar → word order.
const DRILL_KINDS = [
  ["m", "Nối từ với nghĩa"],
  ["l", "Nghe rồi chọn câu đáp thích hợp"],
  ["c", "Chọn từ điền vào chỗ trống"],
  ["r", "Chọn câu trả lời phù hợp"],
  ["q", "Đọc câu trả lời, chọn câu hỏi phù hợp"],
  ["t", "Chọn câu tiếng Trung đúng với câu tiếng Việt"],
  ["x", "Tình huống: bạn sẽ nói gì?"],
  ["e", "Chọn câu đúng ngữ pháp"],
  ["j", "Đọc rồi phán đoán đúng / sai"],
  ["o", "Sắp xếp các từ thành câu"]
];
const GAP = "（　）";
const drillView = { pinyin: true, key: "" };

// Pinyin for a sentence: longest match against the course words, then single characters.
const WORD_PINYIN = new Map();
ALL_WORDS.forEach((w) => {
  if (!WORD_PINYIN.has(w.hanzi)) WORD_PINYIN.set(w.hanzi, w.display.toLowerCase());
});
const MAX_WORD = Math.max(...ALL_WORDS.map((w) => w.chars.length));
const isHan = (ch) => /\p{Script=Han}/u.test(ch);

function charPinyin(ch) {
  const entry = charReading.get(ch);
  if (entry) return entry.pinyin;
  const part = partInfo(ch);
  return part ? part[2] : "";
}

function segmentHanzi(text) {
  const chars = [...text];
  const out = [];
  for (let i = 0; i < chars.length; ) {
    if (!isHan(chars[i])) {
      const last = out[out.length - 1];
      if (last && !last.py) last.text += chars[i];
      else out.push({ text: chars[i], py: "" });
      i += 1;
      continue;
    }
    let n = Math.min(MAX_WORD, chars.length - i);
    for (; n > 1; n -= 1) if (WORD_PINYIN.has(chars.slice(i, i + n).join(""))) break;
    const word = chars.slice(i, i + n).join("");
    out.push({ text: word, py: n > 1 ? WORD_PINYIN.get(word) : WORD_PINYIN.get(word) || charPinyin(word) });
    i += n;
  }
  // Print the readings the textbook prints: measure word 个 is ge; 不 before a fourth tone is bú;
  // 一 before a fourth / neutral tone is yí, before the other tones yì (not in numbers or dates).
  const firstTone = (seg) => (seg?.py ? syllableTone(seg.py.split(/[\s']/)[0]) : 0);
  out.forEach((seg) => {
    if (seg.text === "个") seg.py = "ge";
  });
  out.forEach((seg, k) => {
    const next = out[k + 1];
    const prev = out[k - 1];
    if (seg.text === "不" && firstTone(next) === 4) seg.py = "bú";
    if (seg.text === "一" && next?.py && !/^[月号]/.test(next.text) && !(prev?.py && /[零一二三四五六七八九十第]$/.test(prev.text))) {
      seg.py = firstTone(next) >= 4 ? "yí" : "yì";
    }
  });
  return out;
}

// Hanzi with the pinyin of each word on top (hidden with the "Pinyin" switch).
function pyNodes(text) {
  return segmentHanzi(text).map((seg) => {
    if (!seg.py) return document.createTextNode(seg.text);
    const ruby = el("ruby");
    ruby.append(seg.text);
    ruby.appendChild(el("rt", "", seg.py));
    return ruby;
  });
}

function pySpan(text, className = "") {
  const s = el("span", `hz drillHz ${className}`.trim());
  s.append(...pyNodes(text));
  return s;
}

function gapSentence(text) {
  const wrap = el("span", "hz drillHz drillQ");
  const [before, after = null] = text.split(GAP);
  wrap.append(...pyNodes(before));
  let slot = null;
  if (after !== null) {
    slot = el("span", "gap", "　　");
    wrap.appendChild(slot);
    wrap.append(...pyNodes(after));
  }
  return { wrap, slot };
}

function makeScore(total) {
  const box = el("span", "drillScore");
  const score = { right: 0, done: 0, total, box };
  score.update = () => {
    box.textContent = `Đúng ${score.right}/${total}${score.done === total ? " · Hoàn thành!" : ""}`;
    box.classList.toggle("finished", score.done === total);
  };
  score.update();
  return score;
}

function drillNote(vi) {
  return el("p", "drillNote hidden", vi);
}

function markDone(li, note, score, missed) {
  note.classList.remove("hidden");
  li.classList.add(missed ? "doneLate" : "doneOk");
  score.done += 1;
  if (!missed) score.right += 1;
  score.update();
}

// Answer buttons shared by the choice kinds; options = [[label node(s), right?], ...].
function answerButtons(li, options, onRight, className = "drillOpts") {
  const opts = el("div", className);
  const st = { missed: false, done: false };
  options.forEach(([nodes, right, cls, audio]) => {
    const b = el("button", `optionBtn drillOpt ${cls || ""}`.trim());
    b.type = "button";
    b.append(...nodes);
    // Listening options: a 🔊 button reads the option; its text stays hidden until answered.
    let row = b;
    if (audio) {
      row = el("div", "listenRow");
      const play = el("button", "ghost listenPlay", "🔊");
      play.type = "button";
      play.setAttribute("aria-label", "Nghe phương án");
      play.addEventListener("click", () => speak(audio, play));
      row.append(play, b);
    }
    b.addEventListener("click", () => {
      if (st.done) return;
      if (!right) {
        st.missed = true;
        b.classList.add("optionBtnWrong");
        b.disabled = true;
        li.classList.add("missed");
        return;
      }
      st.done = true;
      b.classList.add("optionBtnCorrect");
      onRight(st.missed, b);
    });
    opts.appendChild(row);
  });
  return opts;
}

// 听力 / 选词填空 / 选择回答: one right option among several, shown shuffled.
function choiceItem(item, score) {
  const [kind] = item;
  // "e" items have no prompt: [kind, options, note].
  const [text, options, vi] = kind === "e" ? ["", item[1], item[2]] : item.slice(1);
  const li = el("li", "drillItem");
  const head = el("div", "drillHead");
  let slot = null;
  let reveal = null;
  if (kind === "t") {
    head.appendChild(el("span", "drillVi", text));
  } else if (kind === "x") {
    head.append(el("span", "drillTag", "Tình huống:"), el("span", "drillVi", text));
  } else if (kind === "q") {
    head.append(el("span", "drillTag", "Đáp:"), pySpan(text, "drillQ"));
  } else if (kind === "e") {
    head.appendChild(el("span", "drillTag", "Câu nào đúng?"));
  } else if (kind === "l") {
    const play = el("button", "ghost drillPlay", "🔊 Nghe");
    play.type = "button";
    play.addEventListener("click", () => speak(text, play));
    reveal = pySpan(text, "drillQ hidden");
    head.append(play, reveal);
  } else if (kind === "c") {
    const q = gapSentence(text);
    slot = q.slot;
    head.appendChild(q.wrap);
  } else {
    head.appendChild(pySpan(text, "drillQ"));
  }
  li.appendChild(head);
  const note = drillNote(vi);
  const long = kind === "l" || options.some((o) => [...o].length > 6);
  const listenNodes = (o, i) => [el("b", "listenKey", "ABCDEF"[i]), pySpan(o, "listenText")];
  const list = shuffle(options.map((o, i) => [pyNodes(o), i === 0, "hz", kind === "l" ? o : null])).map((x, i) =>
    kind === "l" ? [listenNodes(x[3], i), ...x.slice(1)] : x
  );
  li.appendChild(
    answerButtons(li, list, (missed) => {
      if (slot) slot.replaceChildren(...pyNodes(options[0]));
      reveal?.classList.remove("hidden");
      li.classList.add("revealed");
      markDone(li, note, score, missed);
      speak(slot ? text.replace(GAP, options[0]) : kind === "l" || kind === "r" ? `${text}${options[0]}` : kind === "q" ? `${options[0]}${text}` : options[0]);
    }, long ? "drillOpts drillStack" : "drillOpts")
  );
  li.appendChild(note);
  return li;
}

// 判断对错: a short passage and a ★ statement that is true or false.
function judgeItem(item, score) {
  const [, passage, statement, truth, vi] = item;
  const li = el("li", "drillItem");
  const head = el("div", "drillHead drillJudge");
  const play = el("button", "ghost drillPlay", "🔊");
  play.type = "button";
  play.setAttribute("aria-label", "Nghe đoạn văn");
  play.addEventListener("click", () => speak(passage, play));
  head.append(play, pySpan(passage, "drillQ judgeText"));
  const star = el("p", "drillStar");
  star.append("★ ", pySpan(statement));
  li.append(head, star);
  const note = drillNote(vi);
  const options = [
    [[el("span", "hz", "对"), " Đúng"], truth],
    [[el("span", "hz", "错"), " Sai"], !truth]
  ];
  li.appendChild(
    answerButtons(li, options, (missed) => {
      li.classList.add("revealed");
      markDone(li, note, score, missed);
    })
  );
  li.appendChild(note);
  return li;
}

// 连词成句: tap the words in order to build the sentence.
function orderItem(item, score) {
  const [, chunks, vi, alts = []] = item;
  const accepted = [chunks.join(""), ...alts];
  const li = el("li", "drillItem");
  const line = el("div", "orderLine");
  const bank = el("div", "orderBank");
  const note = drillNote(vi);
  const actions = el("div", "orderActions hidden");
  const retry = el("button", "ghost", "Làm lại");
  retry.type = "button";
  const show = el("button", "ghost", "Xem đáp án");
  show.type = "button";
  actions.append(retry, show);
  let missed = false;
  let done = false;
  const placed = [];
  const chips = shuffle(chunks.map((c, i) => ({ c, i })));
  if (chips.length > 1 && chips.every((x, k) => x.i === k)) chips.push(chips.shift());

  const finish = (right) => {
    done = true;
    line.classList.add(right ? "ok" : "shown");
    actions.classList.add("hidden");
    markDone(li, note, score, missed || !right);
    speak(chunks.join(""));
  };
  const render = () => {
    line.replaceChildren(
      ...(placed.length
        ? placed.map((x) => {
            const b = el("button", "chunk placed hz");
            b.type = "button";
            b.append(...pyNodes(x.c));
            b.addEventListener("click", () => {
              if (done) return;
              placed.splice(placed.indexOf(x), 1);
              line.classList.remove("bad");
              actions.classList.add("hidden");
              render();
            });
            return b;
          })
        : [el("span", "orderHint", "Bấm các từ bên dưới theo đúng thứ tự…")])
    );
    bank.replaceChildren(
      ...chips.filter((x) => !placed.includes(x)).map((x) => {
        const b = el("button", "chunk hz");
        b.type = "button";
        b.append(...pyNodes(x.c));
        b.addEventListener("click", () => {
          if (done) return;
          placed.push(x);
          render();
          if (placed.length !== chunks.length) return;
          if (accepted.includes(placed.map((p) => p.c).join(""))) finish(true);
          else {
            missed = true;
            li.classList.add("missed");
            line.classList.add("bad");
            actions.classList.remove("hidden");
          }
        });
        return b;
      })
    );
  };
  retry.addEventListener("click", () => {
    placed.length = 0;
    line.classList.remove("bad");
    actions.classList.add("hidden");
    render();
  });
  show.addEventListener("click", () => {
    placed.length = 0;
    chunks.forEach((c) => placed.push(chips.find((x) => x.c === c && !placed.includes(x))));
    line.classList.remove("bad");
    render();
    finish(false);
  });
  render();
  li.append(line, bank, actions, note);
  return li;
}

// Every word of the lesson, in groups of about five, to match with its meaning.
function matchItems(lesson) {
  const words = ALL_WORDS.filter((w) => w.lesson === lesson.id);
  const groups = Math.max(1, Math.round(words.length / 5));
  return Array.from({ length: groups }, (_, g) => ["m", words.filter((_, i) => i % groups === g)]);
}

function matchItem(item, score) {
  const [, words] = item;
  const li = el("li", "drillItem");
  const grid = el("div", "matchGrid");
  const left = el("div", "matchCol");
  const right = el("div", "matchCol");
  grid.append(left, right);
  let missed = false;
  let picked = null;
  let left_ = words.length;
  const meaningOf = (b) => b.dataset.meaning;
  const pick = (b) => {
    if (b.disabled) return;
    if (!picked || picked.parentNode === b.parentNode) {
      if (picked) picked.classList.remove("picked");
      picked = picked === b ? null : b;
      b.classList.toggle("picked", picked === b);
      if (picked?.dataset.hanzi) speak(picked.dataset.hanzi);
      return;
    }
    const [h, m] = picked.parentNode === left ? [picked, b] : [b, picked];
    picked.classList.remove("picked");
    picked = null;
    if (meaningOf(h) === meaningOf(m)) {
      [h, m].forEach((x) => {
        x.disabled = true;
        x.classList.add("optionBtnCorrect");
      });
      left_ -= 1;
      if (!left_) markDone(li, el("span"), score, missed);
    } else {
      missed = true;
      li.classList.add("missed");
      [h, m].forEach((x) => {
        x.classList.add("optionBtnWrong");
        setTimeout(() => x.classList.remove("optionBtnWrong"), 600);
      });
    }
  };
  shuffle(words).forEach((w) => {
    const b = el("button", "optionBtn drillOpt matchHz hz");
    b.type = "button";
    b.dataset.meaning = w.meaning;
    b.dataset.hanzi = w.hanzi;
    b.append(w.hanzi);
    b.appendChild(el("small", "matchPy", w.display));
    b.addEventListener("click", () => pick(b));
    left.appendChild(b);
  });
  shuffle(words).forEach((w) => {
    const b = el("button", "optionBtn drillOpt matchVi", w.meaning);
    b.type = "button";
    b.dataset.meaning = w.meaning;
    b.addEventListener("click", () => pick(b));
    right.appendChild(b);
  });
  li.append(el("p", "hint", "Bấm một từ rồi bấm nghĩa của nó."), grid);
  return li;
}

function renderLessonDrills(lesson, open) {
  const items = [...matchItems(lesson), ...lesson.exercises];
  const part = collapsible(`${lessonLabel(lesson)} — ${items.length} câu`, open);
  part.classList.add("drillLesson");
  const score = makeScore(items.length);
  const reset = el("button", "ghost drillReset", "↺ Làm lại cả bài");
  reset.type = "button";
  reset.addEventListener("click", () => part.replaceWith(renderLessonDrills(lesson, true)));
  const bar = el("div", "drillBar");
  bar.append(score.box, reset);
  part.appendChild(bar);
  let no = 0;
  DRILL_KINDS.forEach(([kind, title], k) => {
    const list = items.filter((it) => it[0] === kind);
    if (!list.length) return;
    part.appendChild(el("h4", "drillTitle", `${k + 1}. ${title}`));
    const ol = el("ol", "drillList");
    ol.start = no + 1;
    list.forEach((it) =>
      ol.appendChild(
        kind === "o" ? orderItem(it, score) : kind === "j" ? judgeItem(it, score) : kind === "m" ? matchItem(it, score) : choiceItem(it, score)
      )
    );
    no += list.length;
    part.appendChild(ol);
  });
  return part;
}

// Lessons whose exercises are shown: the lesson in the bar, the ticked ones, or those of the picked words.
function drillLessons() {
  let lessons;
  if (state.scope === "custom") lessons = ALL_LESSONS.filter((l) => [...state.custom].some((id) => id.startsWith(`${l.id}-`)));
  else if (state.scope === "multi") lessons = courseLessons().filter((l) => state.lessons.has(l.id));
  else if (state.lesson === "all") lessons = courseLessons();
  else lessons = [lessonById.get(state.lesson)].filter(Boolean);
  return lessons;
}

function renderDrills(force = false) {
  const lessons = drillLessons();
  const key = lessons.map((l) => l.id).join(",");
  refs.drillBody.classList.toggle("hidePy", !drillView.pinyin);
  if (!force && key === drillView.key) return;
  drillView.key = key;
  refs.drillBody.replaceChildren(...lessons.map((l, i) => renderLessonDrills(l, i === 0)));
  if (!lessons.length) refs.drillBody.textContent = "Chưa chọn bài nào.";
}

// ---------- Tab: Nhập pinyin ----------

const inputQ = { word: null, revealed: false, streak: 0 };

function renderInputMeaning() {
  const show = refs.inputShowMeaning.checked && inputQ.word;
  refs.inputMeaning.classList.toggle("hidden", !show);
  if (show) refs.inputMeaning.textContent = `Nghĩa: ${inputQ.word.meaning}${state.showHv ? ` · HV: ${inputQ.word.hv}` : ""}`;
}

function nextInputQuestion() {
  if (!state.pool.length) {
    inputQ.word = null;
    refs.inputPrompt.textContent = "—";
    setFeedback(refs.inputFeedback, "Không có từ nào theo bộ lọc.", false);
    return;
  }
  inputQ.word = pickFresh(state.pool, inputQ.word);
  inputQ.revealed = false;
  const listen = refs.inputMode.value === "listen";
  refs.inputPrompt.textContent = listen ? "🔊" : inputQ.word.hanzi;
  refs.inputPrompt.classList.toggle("listen", listen);
  refs.inputAnswer.value = "";
  refs.inputPreview.textContent = "";
  renderInputMeaning();
  setFeedback(refs.inputFeedback, "", true);
  if (listen) speak(inputQ.word.hanzi, refs.inputPrompt);
}

function submitInput(event) {
  event.preventDefault();
  const word = inputQ.word;
  if (!word || !refs.inputAnswer.value.trim()) return;
  const result = checkPinyin(word, refs.inputAnswer.value, state.strictTone);
  if (result === "ok") {
    if (!inputQ.revealed) inputQ.streak += 1;
    bumpStreak(refs.inputStreak, refs.inputStreakCount, inputQ.streak);
    nextInputQuestion();
    setFeedback(refs.inputFeedback, ["✓ Đúng: ", ...wordSummary(word)], true);
    return;
  }
  inputQ.streak = 0;
  bumpStreak(refs.inputStreak, refs.inputStreakCount, 0);
  setFeedback(
    refs.inputFeedback,
    result === "tone"
      ? "Đúng chữ cái nhưng sai thanh điệu. Thử lại hoặc bấm Ra đáp án."
      : "Chưa đúng. Thử lại hoặc bấm Ra đáp án.",
    false
  );
  refs.inputAnswer.select();
}

function revealInput() {
  const word = inputQ.word;
  if (!word) return;
  inputQ.revealed = true;
  inputQ.streak = 0;
  bumpStreak(refs.inputStreak, refs.inputStreakCount, 0);
  setFeedback(refs.inputFeedback, ["Đáp án: ", ...wordSummary(word)], true);
  refs.inputAnswer.value = word.display;
  refs.inputPreview.textContent = "";
  refs.inputAnswer.focus();
  refs.inputAnswer.select();
  speak(word.hanzi);
}

// ---------- Tab: Trắc nghiệm ----------

const chooseQ = { word: null, answered: false, missed: false, streak: 0 };

function nextChooseQuestion() {
  const mode = refs.chooseMode.value;
  // What the four answer buttons show: meanings for "chữ Hán → nghĩa", hanzi for every other mode.
  const key = mode === "hanzi2meaning" ? "meaning" : "hanzi";
  refs.chooseOptions.replaceChildren();
  setFeedback(refs.chooseFeedback, "", true);
  if (!state.pool.length) {
    chooseQ.word = null;
    refs.choosePrompt.textContent = "Không có từ nào theo bộ lọc.";
    return;
  }

  const word = pickFresh(state.pool, chooseQ.word);
  // Distractors: prefer the filtered pool, top up from all of HSK 1. Never two options
  // that look the same, and never one that shares the prompt (他/她 both read tā).
  const clash = (w) =>
    w.hanzi === word.hanzi || w.meaning === word.meaning || stripTones(w.display) === stripTones(word.display);
  const seen = new Set([word[key]]);
  const distractors = [];
  for (const source of [shuffle(state.pool), shuffle(ALL_WORDS)]) {
    for (const w of source) {
      if (distractors.length === 3) break;
      if (clash(w) || seen.has(w[key])) continue;
      seen.add(w[key]);
      distractors.push(w);
    }
  }

  chooseQ.word = word;
  chooseQ.answered = false;
  chooseQ.missed = false;
  const audio = mode === "audio2hanzi";
  refs.chooseSpeak.classList.toggle("hidden", !audio);
  refs.choosePrompt.className = "choosePrompt";
  if (mode === "hanzi2meaning") {
    refs.choosePrompt.textContent = word.hanzi;
    refs.choosePrompt.classList.add("hz", "bigHz");
  } else if (mode === "meaning2hanzi") {
    refs.choosePrompt.textContent = word.meaning;
  } else if (mode === "pinyin2hanzi") {
    refs.choosePrompt.textContent = word.display;
    refs.choosePrompt.classList.add("pinyinBig");
  } else {
    refs.choosePrompt.textContent = "Nghe và chọn chữ đúng";
    speak(word.hanzi, refs.chooseSpeak);
  }

  shuffle([word, ...distractors]).forEach((w) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "optionBtn";
    if (key === "hanzi") btn.classList.add("hz");
    else btn.classList.add("meaningOpt");
    btn.textContent = w[key];
    btn.addEventListener("click", () => answerChoose(btn, w));
    refs.chooseOptions.appendChild(btn);
  });
}

function answerChoose(btn, picked) {
  const word = chooseQ.word;
  if (!word || chooseQ.answered) return;
  if (picked === word) {
    chooseQ.answered = true;
    // Only a first-try answer keeps the streak going.
    if (!chooseQ.missed) chooseQ.streak += 1;
    bumpStreak(refs.chooseStreak, refs.chooseStreakCount, chooseQ.streak);
    btn.classList.add("optionBtnCorrect");
    setFeedback(refs.chooseFeedback, ["✓ Đúng: ", ...wordSummary(word)], true);
    speak(word.hanzi);
    setTimeout(() => {
      if (chooseQ.word === word) nextChooseQuestion();
    }, 1300);
  } else {
    btn.classList.add("optionBtnWrong");
    btn.disabled = true;
    chooseQ.missed = true;
    chooseQ.streak = 0;
    bumpStreak(refs.chooseStreak, refs.chooseStreakCount, 0);
    setFeedback(refs.chooseFeedback, ["✗ Đó là ", ...wordSummary(picked), ". Chọn lại nhé."], false);
  }
}

// ---------- Tab: Flashcard ----------

const flashQ = { word: null, flipped: false };

function renderFlashBack(word) {
  const face = refs.flashBackFace;
  face.replaceChildren();
  const hz = hanziSpan(word.hanzi);
  hz.classList.add("flashHz");
  const py = document.createElement("span");
  py.className = "flashPinyin";
  py.textContent = word.display;
  const mean = document.createElement("span");
  mean.className = "flashMeaning";
  mean.textContent = word.meaning;
  face.append(hz, py, mean);
  if (state.showHv) {
    const hv = document.createElement("span");
    hv.className = "flashHv";
    hv.textContent = `Hán Việt: ${word.hv}`;
    face.appendChild(hv);
  }
}

function nextFlashQuestion() {
  if (!state.pool.length) {
    flashQ.word = null;
    refs.flashFrontFace.textContent = "Không có từ";
    refs.flashBackFace.classList.add("hidden");
    return;
  }
  const word = pickFresh(state.pool, flashQ.word);
  flashQ.word = word;
  flashQ.flipped = false;
  const front = refs.flashFront.value;
  refs.flashFrontFace.textContent = front === "hanzi" ? word.hanzi : word.meaning;
  refs.flashFrontFace.className = front === "hanzi" ? "hz flashHz" : "flashMeaning";
  refs.flashFrontFace.classList.remove("hidden");
  refs.flashBackFace.classList.add("hidden");
  renderFlashBack(word);
}

function flipFlash() {
  if (!flashQ.word) return;
  flashQ.flipped = !flashQ.flipped;
  refs.flashFrontFace.classList.toggle("hidden", flashQ.flipped);
  refs.flashBackFace.classList.toggle("hidden", !flashQ.flipped);
  if (flashQ.flipped) speak(flashQ.word.hanzi);
}

// ---------- Tab: Thanh điệu ----------

const TONE_BUTTONS = [
  [1, "ā", "Thanh 1"],
  [2, "á", "Thanh 2"],
  [3, "ǎ", "Thanh 3"],
  [4, "à", "Thanh 4"],
  [5, "a", "Thanh nhẹ"]
];

const toneQ = { word: null, answers: [], picks: [], active: 0, checked: false, mistake: false, streak: 0 };

function renderToneWord() {
  const word = toneQ.word;
  refs.toneWord.textContent = !word ? "—" : refs.toneShowHanzi.checked || toneQ.checked ? word.hanzi : "？";
}

function renderToneSyllables() {
  const box = refs.toneSyllables;
  box.replaceChildren();
  if (!toneQ.word) return;
  syllablesOf(toneQ.word.pinyin).forEach((syl, i) => {
    const col = document.createElement("div");
    col.className = "toneCol";
    if (i === toneQ.active && !toneQ.checked) col.classList.add("active");
    const label = document.createElement("div");
    label.className = "toneSyl";
    const pick = toneQ.picks[i];
    const shown = toneQ.checked ? syl.toLowerCase() : pick ? markSyllable(stripTones(syl), pick) : stripTones(syl).toLowerCase();
    label.textContent = shown;
    if (toneQ.checked) label.classList.add(pick === toneQ.answers[i] ? "ok" : "bad");
    col.appendChild(label);

    const btns = document.createElement("div");
    btns.className = "toneBtns";
    TONE_BUTTONS.forEach(([tone, glyph, title]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "toneBtn";
      b.textContent = glyph;
      b.title = title;
      b.setAttribute("aria-label", `${stripTones(syl)} ${title}`);
      if (pick === tone) b.classList.add("picked");
      if (toneQ.checked && tone === toneQ.answers[i]) b.classList.add("answer");
      b.disabled = toneQ.checked;
      b.addEventListener("click", () => pickTone(i, tone));
      btns.appendChild(b);
    });
    col.appendChild(btns);
    col.addEventListener("click", (e) => {
      if (toneQ.checked || e.target.closest(".toneBtn")) return;
      toneQ.active = i;
      renderToneSyllables();
    });
    box.appendChild(col);
  });
}

function pickTone(i, tone) {
  if (toneQ.checked) return;
  toneQ.picks[i] = tone;
  // Advance to the next syllable that still needs a tone.
  const next = toneQ.picks.findIndex((p, j) => j > i && !p);
  const firstEmpty = toneQ.picks.findIndex((p) => !p);
  toneQ.active = next >= 0 ? next : firstEmpty >= 0 ? firstEmpty : i;
  renderToneSyllables();
}

function nextToneQuestion() {
  setFeedback(refs.toneFeedback, "", true);
  if (!state.pool.length) {
    toneQ.word = null;
    renderToneWord();
    renderToneSyllables();
    return;
  }
  const word = pickFresh(state.pool, toneQ.word);
  const answers = syllablesOf(word.pinyin).map(syllableTone);
  Object.assign(toneQ, { word, answers, picks: answers.map(() => 0), active: 0, checked: false, mistake: false });
  refs.toneCheck.textContent = "Kiểm tra";
  renderToneWord();
  renderToneSyllables();
  speak(word.hanzi, refs.tonePlay);
}

function checkTones() {
  const word = toneQ.word;
  if (!word) return;
  if (toneQ.checked) return nextToneQuestion();
  if (toneQ.picks.some((p) => !p)) {
    setFeedback(refs.toneFeedback, "Hãy chọn thanh cho tất cả âm tiết.", false);
    return;
  }
  toneQ.checked = true;
  const ok = toneQ.picks.every((p, i) => p === toneQ.answers[i]);
  toneQ.streak = ok ? toneQ.streak + 1 : 0;
  bumpStreak(refs.toneStreak, refs.toneStreakCount, toneQ.streak);
  refs.toneCheck.textContent = "Từ tiếp theo";
  renderToneWord();
  renderToneSyllables();

  const third = toneQ.answers.some((t, i) => t === 3 && toneQ.answers[i + 1] === 3);
  const sandhi = third ? " (Lưu ý: hai thanh 3 liền nhau thì thanh 3 đầu đọc thành thanh 2.)" : "";
  setFeedback(refs.toneFeedback, [ok ? "✓ Chính xác: " : "✗ Chưa đúng: ", ...wordSummary(word), sandhi], ok);
  refs.toneCheck.focus();
}

// ---------- Tab: Typing 1 phút ----------

const TYPING_DURATION = 60;
const BEST_KEY = "hanziTypingBest";
const typing = { words: [], index: 0, results: [], startedAt: 0, timer: null, finished: false, best: 0 };

// Accept "u" for "ü" too while typing toneless pinyin (nver / nuer for 女儿).
const typingNorm = (text) => parsePinyin(text).letters;
function typingMatches(word, typed, prefix = false) {
  return acceptedForms(word).some((form) => {
    const ref = parsePinyin(form).letters;
    return [ref, ref.replace(/ü/g, "u")].some((r) => (prefix ? r.startsWith(typed) : r === typed));
  });
}

function loadBestWpm() {
  try {
    typing.best = Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    typing.best = 0;
  }
}

function saveBestWpm(wpm) {
  if (wpm <= typing.best) return false;
  typing.best = wpm;
  try {
    localStorage.setItem(BEST_KEY, String(wpm));
  } catch {
    /* storage unavailable: keep in memory only */
  }
  return true;
}

function nextTypingWord() {
  const source = state.pool.length >= 5 ? state.pool : ALL_WORDS;
  const last = typing.words[typing.words.length - 1]?.word;
  typing.words.push({ word: pickFresh(source, last) });
}

function typingStats(elapsedSec) {
  const correct = typing.results.filter((r) => r.ok);
  const chars = correct.reduce((sum, r) => sum + r.typed.length + 1, 0);
  const minutes = Math.max(elapsedSec, 1) / 60;
  return { wpm: Math.round(chars / 5 / minutes), correct: correct.length, wrong: typing.results.length - correct.length };
}

function renderTypingStrip() {
  const strip = refs.typingStrip;
  strip.classList.toggle("showPinyin", refs.typingShowPinyin.checked);
  strip.replaceChildren();
  const from = Math.max(0, typing.index - 2);
  for (let i = from; i < typing.index + 6; i += 1) {
    while (typing.words.length <= i) nextTypingWord();
    const { word } = typing.words[i];
    const span = document.createElement("span");
    span.className = "w";
    const hz = hanziSpan(word.hanzi);
    const py = document.createElement("small");
    py.textContent = stripTones(word.display).replace(/'/g, "").toLowerCase();
    span.append(hz, py);
    if (i < typing.index) span.classList.add(typing.results[i].ok ? "ok" : "bad");
    if (i === typing.index) span.classList.add("current");
    strip.appendChild(span);
  }
}

function renderTypingStats() {
  const elapsed = typing.startedAt ? (performance.now() - typing.startedAt) / 1000 : 0;
  const left = Math.max(0, Math.ceil(TYPING_DURATION - elapsed));
  const s = typingStats(Math.min(elapsed, TYPING_DURATION));
  refs.typingTime.textContent = left;
  refs.typingTime.classList.toggle("low", typing.startedAt > 0 && left <= 10);
  refs.typingWpm.textContent = typing.startedAt ? s.wpm : 0;
  refs.typingCorrect.textContent = s.correct;
  refs.typingWrong.textContent = s.wrong;
  refs.typingBest.textContent = typing.best || "–";
}

function resetTyping(focus = true) {
  clearInterval(typing.timer);
  Object.assign(typing, { words: [], index: 0, results: [], startedAt: 0, timer: null, finished: false });
  refs.typingInput.value = "";
  refs.typingInput.disabled = false;
  refs.typingInput.classList.remove("bad");
  refs.typingResult.classList.add("hidden");
  renderTypingStrip();
  renderTypingStats();
  if (focus) refs.typingInput.focus();
}

function startTyping() {
  typing.startedAt = performance.now();
  typing.timer = setInterval(() => {
    if ((performance.now() - typing.startedAt) / 1000 >= TYPING_DURATION) finishTyping();
    else renderTypingStats();
  }, 100);
}

function submitTypingWord() {
  const typed = typingNorm(refs.typingInput.value);
  if (!typed || typing.finished) return;
  const { word } = typing.words[typing.index];
  typing.results.push({ word, typed, ok: typingMatches(word, typed) });
  typing.index += 1;
  refs.typingInput.value = "";
  refs.typingInput.classList.remove("bad");
  renderTypingStrip();
  renderTypingStats();
}

function finishTyping() {
  clearInterval(typing.timer);
  typing.finished = true;
  const pending = typingNorm(refs.typingInput.value);
  if (pending && typingMatches(typing.words[typing.index].word, pending)) submitTypingWord();
  refs.typingInput.disabled = true;

  const s = typingStats(TYPING_DURATION);
  const total = s.correct + s.wrong;
  const accuracy = total ? Math.round((s.correct / total) * 100) : 0;
  const isRecord = saveBestWpm(s.wpm);
  renderTypingStats();

  const box = refs.typingResult;
  box.replaceChildren();
  const h = document.createElement("h3");
  h.textContent = isRecord ? "Hết giờ! Kỷ lục mới 🎉" : "Hết giờ!";
  const big = document.createElement("div");
  big.className = "big";
  big.textContent = `${s.wpm} WPM`;
  const info = document.createElement("p");
  info.textContent = `Độ chính xác ${accuracy}% · ${s.correct} từ đúng · ${s.wrong} từ sai`;
  box.append(h, big, info);

  const mistakes = typing.results.filter((r) => !r.ok);
  if (mistakes.length) {
    const t = document.createElement("strong");
    t.textContent = "Từ gõ sai:";
    const ul = document.createElement("ul");
    mistakes.forEach((r) => {
      const li = document.createElement("li");
      li.append(hanziSpan(r.word.hanzi), ` → đáp án ${r.word.display} (${r.word.meaning}), bạn gõ ${r.typed}`);
      ul.appendChild(li);
    });
    box.append(t, ul);
  }
  box.classList.remove("hidden");
  refs.typingRestart.focus();
}

function bindTyping() {
  loadBestWpm();
  refs.typingInput.addEventListener("input", () => {
    if (typing.finished) return;
    if (!typing.startedAt && refs.typingInput.value.trim()) startTyping();
    if (/\s/.test(refs.typingInput.value)) {
      refs.typingInput.value = refs.typingInput.value.replace(/\s+/g, "");
      submitTypingWord();
      return;
    }
    const typed = typingNorm(refs.typingInput.value);
    const { word } = typing.words[typing.index];
    refs.typingInput.classList.toggle("bad", Boolean(typed) && !typingMatches(word, typed, true));
  });
  refs.typingInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitTypingWord();
    } else if (e.key === "Escape") {
      resetTyping();
    }
  });
  refs.typingRestart.addEventListener("click", () => resetTyping());
  refs.typingShowPinyin.addEventListener("change", () => {
    renderTypingStrip();
    refs.typingInput.focus();
  });
}

// ---------- Tab: Tập viết ----------

const writer = {
  chars: [],
  index: 0,
  mode: "trace",
  size: 10,
  erasing: false,
  strokes: [],
  current: null,
  ctx: null,
  graded: 0,
  correct: 0,
  grading: false
};

function writeLabel(entry) {
  return entry.word.chars.length === 1
    ? `${entry.pinyin} · ${entry.word.meaning}`
    : `${entry.pinyin} · trong từ ${entry.word.display} (${entry.word.meaning})`;
}

function syncWriteChars() {
  const prev = writer.chars[writer.index]?.char;
  writer.chars = state.pool.length ? charEntries(state.pool) : ALL_CHARS;
  const keep = writer.chars.findIndex((e) => e.char === prev);
  writer.index = keep >= 0 ? keep : 0;
  refs.writeChar.replaceChildren(
    ...writer.chars.map((entry, i) => {
      const opt = document.createElement("option");
      opt.value = i;
      // No hanzi here: in "Tự viết" it would give the answer away.
      opt.textContent = writeLabel(entry);
      return opt;
    })
  );
  showWriteChar(writer.index, keep < 0);
}

function showWriteChar(i, clearBoard = true) {
  const n = writer.chars.length;
  if (!n) return;
  writer.index = ((i % n) + n) % n;
  const entry = writer.chars[writer.index];
  refs.writeChar.value = writer.index;
  // Hide a revealed/peeked model instantly before swapping the character, so the
  // fade-out never flashes the answer in "Tự viết" mode.
  const guide = refs.writeGuide;
  guide.style.transition = "none";
  guide.classList.remove("reveal", "peek");
  void guide.offsetWidth;
  guide.textContent = entry.char;
  requestAnimationFrame(() => (guide.style.transition = ""));
  refs.writePinyin.textContent = entry.pinyin;
  refs.writeMeaning.textContent = entry.word.chars.length === 1
    ? `${entry.word.meaning}${state.showHv ? ` · HV: ${entry.word.hv}` : ""}`
    : `trong từ ${entry.word.display} – ${entry.word.meaning}`;
  if (clearBoard) {
    writer.strokes = [];
    redrawBoard();
    clearWriteResult();
  }
}

function clearWriteResult() {
  refs.writeResult.replaceChildren();
  refs.writeResult.classList.remove("ok", "bad");
  refs.writeGuide.classList.remove("reveal");
}

function renderWriteTally() {
  refs.writeTally.textContent = writer.graded
    ? `Đã chấm ${writer.graded} chữ · Đúng ${writer.correct} (${Math.round((writer.correct / writer.graded) * 100)}%)`
    : "";
}

async function gradeWriting() {
  if (writer.grading) return;
  const entry = writer.chars[writer.index];
  const user = shapeFromStrokes(writer.strokes);
  clearWriteResult();
  if (!entry || !user) {
    refs.writeResult.textContent = "Hãy viết chữ lên bảng trước khi chấm.";
    refs.writeResult.classList.add("bad");
    return;
  }
  writer.grading = true;
  refs.writeGrade.disabled = true;
  refs.writeGrade.textContent = "Đang chấm…";
  let r;
  try {
    r = await gradeShape(user.shape, entry.char);
  } finally {
    writer.grading = false;
    refs.writeGrade.disabled = false;
    refs.writeGrade.textContent = "Chấm điểm";
  }
  writer.graded += 1;
  if (r.ok) writer.correct += 1;
  renderWriteTally();
  refs.writeResult.textContent = r.ok
    ? `✓ Đúng! ${r.score} điểm · ${user.strokeCount} nét`
    : `✗ Chưa đúng · ${r.score} điểm · ${user.strokeCount} nét`;
  refs.writeResult.classList.add(r.ok ? "ok" : "bad");
  refs.writeGuide.classList.add("reveal");
}

function setWriteMode(mode) {
  writer.mode = mode;
  [...refs.writeMode.children].forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
  refs.writeGuide.classList.toggle("off", mode === "recall");
  refs.writePeek.classList.toggle("hidden", mode !== "recall");
  refs.writeHint.textContent = mode === "recall"
    ? "Nhìn pinyin và nghĩa rồi tự viết chữ, bấm Chấm điểm (Enter). Giữ nút \"xem mẫu\" để so sánh."
    : "Tô theo chữ mờ rồi bấm Chấm điểm (Enter). Cmd/Ctrl+Z để hoàn tác.";
}

function resizeBoard() {
  const canvas = refs.writeCanvas;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  writer.ctx = canvas.getContext("2d");
  redrawBoard();
}

function drawStroke(ctx, stroke, w) {
  const pts = stroke.points;
  if (!pts.length) return;
  const scale = w / 440;
  ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
  ctx.strokeStyle = ctx.fillStyle = "#1e2a2f";
  ctx.lineCap = ctx.lineJoin = "round";
  if (pts.length === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x * w, pts[0].y * w, (stroke.size * pts[0].p * scale) / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  for (let i = 1; i < pts.length; i += 1) {
    const a = pts[i - 1];
    const b = pts[i];
    const prevMid = i > 1 ? { x: (pts[i - 2].x + a.x) / 2, y: (pts[i - 2].y + a.y) / 2 } : a;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    ctx.lineWidth = stroke.size * ((a.p + b.p) / 2) * scale;
    ctx.beginPath();
    ctx.moveTo(prevMid.x * w, prevMid.y * w);
    ctx.quadraticCurveTo(a.x * w, a.y * w, mid.x * w, mid.y * w);
    if (i === pts.length - 1) ctx.lineTo(b.x * w, b.y * w);
    ctx.stroke();
  }
}

function redrawBoard() {
  const ctx = writer.ctx;
  if (!ctx) return;
  const w = refs.writeCanvas.width;
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, refs.writeCanvas.height);
  writer.strokes.forEach((s) => drawStroke(ctx, s, w));
  if (writer.current) drawStroke(ctx, writer.current, w);
}

function boardPoint(e) {
  const rect = refs.writeCanvas.getBoundingClientRect();
  const p = e.pointerType === "pen" && e.pressure > 0 ? 0.35 + e.pressure * 1.1 : 1;
  return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height, p };
}

function undoStroke() {
  writer.strokes.pop();
  redrawBoard();
}

function bindWriter() {
  const canvas = refs.writeCanvas;
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
    clearWriteResult();
    writer.current = { points: [boardPoint(e)], size: writer.erasing ? writer.size * 3 : writer.size, erase: writer.erasing };
    redrawBoard();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!writer.current) return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    (events.length ? events : [e]).forEach((ev) => writer.current.points.push(boardPoint(ev)));
    redrawBoard();
  });
  const endStroke = () => {
    if (!writer.current) return;
    writer.strokes.push(writer.current);
    writer.current = null;
    redrawBoard();
  };
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  new ResizeObserver(resizeBoard).observe(refs.writeBoard);

  refs.writeChar.addEventListener("change", () => showWriteChar(Number(refs.writeChar.value)));
  refs.writePrev.addEventListener("click", () => showWriteChar(writer.index - 1));
  refs.writeNext.addEventListener("click", () => showWriteChar(writer.index + 1));
  refs.writeRandom.addEventListener("click", () => {
    if (writer.chars.length < 2) return showWriteChar(writer.index);
    let i;
    do i = Math.floor(Math.random() * writer.chars.length); while (i === writer.index);
    showWriteChar(i);
  });
  [...refs.writeMode.children].forEach((b) => b.addEventListener("click", () => setWriteMode(b.dataset.mode)));
  [...refs.writeSize.children].forEach((b) =>
    b.addEventListener("click", () => {
      writer.size = Number(b.dataset.size);
      [...refs.writeSize.children].forEach((x) => x.classList.toggle("active", x === b));
    })
  );
  refs.writeEraser.addEventListener("click", () => {
    writer.erasing = !writer.erasing;
    refs.writeEraser.setAttribute("aria-pressed", String(writer.erasing));
    canvas.classList.toggle("erasing", writer.erasing);
  });
  refs.writeUndo.addEventListener("click", undoStroke);
  refs.writeClear.addEventListener("click", () => {
    writer.strokes = [];
    redrawBoard();
    clearWriteResult();
  });
  refs.writeGrade.addEventListener("click", gradeWriting);

  const peek = (on) => refs.writeGuide.classList.toggle("peek", on && writer.mode === "recall");
  refs.writePeek.addEventListener("pointerdown", (e) => {
    peek(true);
    try {
      refs.writePeek.setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((t) => refs.writePeek.addEventListener(t, () => peek(false)));

  setWriteMode("trace");
}

// ---------- Handwriting grading ----------
// Ink and the reference glyph are normalised to a grid (bounding box, adaptive aspect),
// thinned to a skeleton and compared with a truncated symmetric chamfer distance. The
// writing is ranked against every hanzi in HSK 1; it passes when it is close to the
// target and the target is (nearly) the best match.

const GRID = 64;
const GRID_BOX = 56;
const GRADE = { good: 1.6, pass: 3.2, bad: 5.2, tieMargin: 1.1, cap: 7 };

function normaliseBox(bw, bh) {
  const ratio = Math.min(bw, bh) / Math.max(bw, bh);
  const adapted = Math.sqrt(Math.sin((Math.PI / 2) * ratio));
  const short = GRID_BOX * adapted;
  const [w, h] = bw >= bh ? [GRID_BOX, short] : [short, GRID_BOX];
  return { sx: w / bw, sy: h / bh, ox: (GRID - w) / 2, oy: (GRID - h) / 2 };
}

function makeCanvas(n) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  return c;
}

function alphaGrid(ctx, threshold) {
  const data = ctx.getImageData(0, 0, GRID, GRID).data;
  const grid = new Uint8Array(GRID * GRID);
  for (let i = 0; i < grid.length; i += 1) grid[i] = data[i * 4 + 3] > threshold ? 1 : 0;
  return grid;
}

// Zhang–Suen thinning.
function thinGrid(g) {
  const N = GRID;
  const del = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (let pass = 0; pass < 2; pass += 1) {
      del.length = 0;
      for (let y = 1; y < N - 1; y += 1) {
        for (let x = 1; x < N - 1; x += 1) {
          const i = y * N + x;
          if (!g[i]) continue;
          const p = [g[i - N], g[i - N + 1], g[i + 1], g[i + N + 1], g[i + N], g[i + N - 1], g[i - 1], g[i - N - 1]];
          const b = p.reduce((s, v) => s + v, 0);
          if (b < 2 || b > 6) continue;
          let a = 0;
          for (let k = 0; k < 8; k += 1) if (!p[k] && p[(k + 1) % 8]) a += 1;
          if (a !== 1) continue;
          const [p2, , p4, , p6, , p8] = p;
          if (pass === 0 ? (p2 && p4 && p6) || (p4 && p6 && p8) : (p2 && p4 && p8) || (p2 && p6 && p8)) continue;
          del.push(i);
        }
      }
      del.forEach((i) => (g[i] = 0));
      if (del.length) changed = true;
    }
  }
  return g;
}

// Chamfer (3-4) distance transform, in pixels.
function distanceMap(g) {
  const N = GRID;
  const d = new Float32Array(N * N);
  for (let i = 0; i < d.length; i += 1) d[i] = g[i] ? 0 : 1e6;
  const relax = (i, j, w) => {
    if (d[j] + w < d[i]) d[i] = d[j] + w;
  };
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const i = y * N + x;
      if (x > 0) relax(i, i - 1, 3);
      if (y > 0) {
        relax(i, i - N, 3);
        if (x > 0) relax(i, i - N - 1, 4);
        if (x < N - 1) relax(i, i - N + 1, 4);
      }
    }
  }
  for (let y = N - 1; y >= 0; y -= 1) {
    for (let x = N - 1; x >= 0; x -= 1) {
      const i = y * N + x;
      if (x < N - 1) relax(i, i + 1, 3);
      if (y < N - 1) {
        relax(i, i + N, 3);
        if (x < N - 1) relax(i, i + N + 1, 4);
        if (x > 0) relax(i, i + N - 1, 4);
      }
    }
  }
  for (let i = 0; i < d.length; i += 1) d[i] /= 3;
  return d;
}

function makeShape(grid) {
  let count = 0;
  for (let i = 0; i < grid.length; i += 1) count += grid[i];
  return count ? { grid, dt: distanceMap(grid), count } : null;
}

function shapeFromCanvas(src) {
  const ctx = src.getContext("2d", { willReadFrequently: true });
  const { width: w, height: h } = src;
  const data = ctx.getImageData(0, 0, w, h).data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (data[(y * w + x) * 4 + 3] > 40) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const n = normaliseBox(bw, bh);
  const out = makeCanvas(GRID);
  const o = out.getContext("2d", { willReadFrequently: true });
  o.imageSmoothingQuality = "high";
  o.drawImage(src, minX, minY, bw, bh, n.ox, n.oy, bw * n.sx, bh * n.sy);
  return makeShape(thinGrid(alphaGrid(o, 50)));
}

function visibleInkStrokes(strokes) {
  return strokes.filter((s, idx) => {
    if (s.erase) return false;
    const erasers = strokes.slice(idx + 1).filter((e) => e.erase);
    if (!erasers.length) return true;
    return s.points.some((pt) =>
      !erasers.some((e) => e.points.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < e.size / 440 / 2))
    );
  });
}

function shapeFromStrokes(strokes) {
  const ink = visibleInkStrokes(strokes);
  const pts = ink.flatMap((s) => s.points);
  if (!pts.length) return null;
  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const minY = Math.min(...pts.map((p) => p.y));
  const maxY = Math.max(...pts.map((p) => p.y));
  const n = normaliseBox(Math.max(maxX - minX, 0.01), Math.max(maxY - minY, 0.01));
  const s = Math.max(n.sx, n.sy);
  const c = makeCanvas(GRID);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = ctx.fillStyle = "#000";
  const map = (p) => [n.ox + (p.x - minX) * n.sx, n.oy + (p.y - minY) * n.sy];
  strokes.forEach((stroke) => {
    ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
    ctx.lineWidth = stroke.erase ? (stroke.size / 440) * s : 2.4;
    const mp = stroke.points.map(map);
    ctx.beginPath();
    if (mp.length === 1) {
      ctx.arc(mp[0][0], mp[0][1], ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.moveTo(...mp[0]);
    mp.slice(1).forEach((q) => ctx.lineTo(...q));
    ctx.stroke();
  });
  const shape = makeShape(thinGrid(alphaGrid(ctx, 60)));
  return shape ? { shape, strokeCount: ink.length } : null;
}

const GLYPH_FONT = '500 200px "Noto Sans SC"';
const glyphCache = new Map();

async function glyphShape(ch) {
  if (glyphCache.has(ch)) return glyphCache.get(ch);
  try {
    await document.fonts.load(GLYPH_FONT, ch);
  } catch {
    /* fall back to whatever font is available */
  }
  const c = makeCanvas(256);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.font = GLYPH_FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(ch, 128, 128);
  const shape = shapeFromCanvas(c);
  glyphCache.set(ch, shape);
  return shape;
}

function meanDistance(a, b) {
  let sum = 0;
  for (let i = 0; i < a.grid.length; i += 1) if (a.grid[i]) sum += Math.min(b.dt[i], GRADE.cap);
  return sum / a.count;
}

const shapeDistance = (a, b) => (meanDistance(a, b) + meanDistance(b, a)) / 2;

async function gradeShape(shape, target) {
  // Make sure every glyph is in the font cache before ranking.
  try {
    await document.fonts.load(GLYPH_FONT, ALL_CHARS.map((e) => e.char).join(""));
  } catch {
    /* ignore */
  }
  const ranked = [];
  for (const { char } of ALL_CHARS) {
    const ref = await glyphShape(char);
    if (ref) ranked.push({ char, d: shapeDistance(shape, ref) });
  }
  ranked.sort((a, b) => a.d - b.d);
  const mine = ranked.find((r) => r.char === target);
  const best = ranked[0];
  const d = mine ? mine.d : GRADE.bad;
  const ok = d <= GRADE.pass && d <= best.d * GRADE.tieMargin;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const raw = d <= GRADE.pass
    ? 60 + 40 * clamp01((GRADE.pass - d) / (GRADE.pass - GRADE.good))
    : 60 * clamp01((GRADE.bad - d) / (GRADE.bad - GRADE.pass));
  // Closer to another hanzi than to the target → keep the score clearly low.
  const capWrong = best.char !== target ? 40 : 59;
  return { ok, score: Math.round(ok ? Math.max(60, raw) : Math.min(raw, capWrong)), distance: d, ranked };
}

// ---------- Tabs & wiring ----------

function activeTab() {
  return document.querySelector(".tab.active")?.dataset.tab;
}

function renderCurrentTab() {
  const tab = activeTab();
  if (tab === "input") nextInputQuestion();
  if (tab === "choose") nextChooseQuestion();
  if (tab === "flash") nextFlashQuestion();
  if (tab === "tone") nextToneQuestion();
  if (tab === "typing") refs.typingInput.focus();
}

function switchTab(name) {
  refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
  if (name === "write") resizeBoard();
  renderCurrentTab();
}

function bindEvents() {
  refs.scope.forEach((radio) =>
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      if (radio.value === "multi" && !state.lessons.size) state.lessons = new Set([state.lesson === "all" ? courseLessons()[0].id : state.lesson]);
      buildLessonPicker();
      setScope(radio.value);
    })
  );
  refs.lessonSelect.addEventListener("change", () => setLesson(refs.lessonSelect.value));
  refs.lessonPrev.addEventListener("click", () => stepLesson(-1));
  // Off: the true / false passages become listening, shown only once answered.
  refs.drillJudgeText.addEventListener("change", (e) => {
    refs.drillBody.classList.toggle("hideJudge", !e.target.checked);
    try {
      localStorage.setItem("hanziJudgeTextHidden", e.target.checked ? "" : "1");
    } catch (err) {}
  });
  try {
    if (localStorage.getItem("hanziJudgeTextHidden") === "1") {
      refs.drillJudgeText.checked = false;
      refs.drillBody.classList.add("hideJudge");
    }
  } catch (err) {}
  refs.drillPinyin.addEventListener("change", (e) => {
    drillView.pinyin = e.target.checked;
    renderDrills();
  });
  $("lvPinyin").addEventListener("change", (e) => {
    lessonView.pinyin = e.target.checked;
    refs.listBody.classList.toggle("hidePinyin", !lessonView.pinyin);
  });
  $("lvMeaning").addEventListener("change", (e) => {
    lessonView.meaning = e.target.checked;
    refs.listBody.classList.toggle("hideMeaning", !lessonView.meaning);
  });
  refs.lessonNext.addEventListener("click", () => stepLesson(1));
  refs.customPicker.addEventListener("change", () => {
    state.custom = new Set([...refs.customPicker.selectedOptions].map((o) => o.value));
    refreshPool();
  });
  refs.toggleSingle.addEventListener("change", () => {
    state.single = refs.toggleSingle.checked;
    refreshPool();
  });
  refs.toggleMulti.addEventListener("change", () => {
    state.multi = refs.toggleMulti.checked;
    refreshPool();
  });
  refs.toggleStrictTone.addEventListener("change", () => (state.strictTone = refs.toggleStrictTone.checked));
  refs.toggleHv.addEventListener("change", () => {
    state.showHv = refs.toggleHv.checked;
    renderInputMeaning();
    if (flashQ.word) renderFlashBack(flashQ.word);
    showWriteChar(writer.index, false);
    renderWordList();
  });

  refs.tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  refs.lessonAll.addEventListener("click", () => setLessons(courseLessons().map((l) => l.id)));
  refs.lessonNone.addEventListener("click", () => setLessons([]));

  refs.inputNextBtn.addEventListener("click", nextInputQuestion);
  refs.inputMode.addEventListener("change", nextInputQuestion);
  refs.inputForm.addEventListener("submit", submitInput);
  refs.inputRevealBtn.addEventListener("click", revealInput);
  refs.inputPrompt.addEventListener("click", () => inputQ.word && speak(inputQ.word.hanzi, refs.inputPrompt));
  refs.inputShowMeaning.addEventListener("change", renderInputMeaning);
  refs.inputAnswer.addEventListener("input", () => {
    const v = refs.inputAnswer.value;
    const converted = numbersToMarks(v.replace(/v/gi, "ü"));
    refs.inputPreview.textContent = /[0-5]|v/i.test(v) && converted !== v ? `→ ${converted}` : "";
  });

  refs.chooseNextBtn.addEventListener("click", nextChooseQuestion);
  refs.chooseMode.addEventListener("change", nextChooseQuestion);
  refs.chooseSpeak.addEventListener("click", () => chooseQ.word && speak(chooseQ.word.hanzi, refs.chooseSpeak));

  refs.flashNextBtn.addEventListener("click", nextFlashQuestion);
  refs.flashFront.addEventListener("change", nextFlashQuestion);
  refs.flashCard.addEventListener("click", flipFlash);
  refs.flashSpeak.addEventListener("click", () => flashQ.word && speak(flashQ.word.hanzi, refs.flashSpeak));

  refs.toneNextBtn.addEventListener("click", nextToneQuestion);
  refs.tonePlay.addEventListener("click", () => toneQ.word && speak(toneQ.word.hanzi, refs.tonePlay));
  refs.toneCheck.addEventListener("click", checkTones);
  refs.toneShowHanzi.addEventListener("change", renderToneWord);

  document.addEventListener("keydown", (e) => {
    const tab = activeTab();
    const typingInField = e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement;
    if (tab === "tone" && !typingInField && toneQ.word) {
      if (/^[1-5]$/.test(e.key) && !toneQ.checked) {
        e.preventDefault();
        pickTone(toneQ.active, Number(e.key));
      } else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        checkTones();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const n = toneQ.answers.length;
        toneQ.active = (toneQ.active + (e.key === "ArrowLeft" ? n - 1 : 1)) % n;
        renderToneSyllables();
      }
    }
    if (tab === "write" && !typingInField) {
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        gradeWriting();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undoStroke();
      }
    }
  });
}

// ---------- Collapsible options panel ----------

const SIDEBAR_KEY = "hanziSidebarHidden";

function setSidebar(collapsed, remember = true) {
  $("layout").classList.toggle("sideCollapsed", collapsed);
  const btn = $("controlsToggle");
  btn.textContent = collapsed ? "Mở" : "Thu gọn";
  btn.title = collapsed ? "Mở khung tuỳ chọn" : "Thu gọn khung tuỳ chọn";
  btn.setAttribute("aria-expanded", String(!collapsed));
  if (!remember) return;
  try {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
}

function bindSidebar() {
  const collapsed = () => $("layout").classList.contains("sideCollapsed");
  $("controlsToggle").addEventListener("click", () => {
    setSidebar(!collapsed());
    if (activeTab() === "write") resizeBoard();
  });
  $("controlsTitle").addEventListener("click", () => {
    if (!collapsed()) return;
    setSidebar(false);
    if (activeTab() === "write") resizeBoard();
  });
  let hidden = false;
  try {
    hidden = localStorage.getItem(SIDEBAR_KEY) === "1";
  } catch {
    hidden = false;
  }
  setSidebar(hidden, false);
}

function init() {
  bindSidebar();
  // vocab.html?course=hsk2 opens a course; ?lesson=<id> opens one lesson.
  // Without parameters, reopen the last course / lesson.
  const params = new URLSearchParams(location.search);
  const match = lessonById.get(params.get("lesson"));
  const saved = loadSaved();
  const course = match?.course || [params.get("course"), saved.course].find((c) => courseById.has(c)) || COURSES[0].id;
  buildCourseSwitch();
  buildCustomPicker();
  bindEvents();
  bindTyping();
  bindWriter();
  state.course = null;
  setCourse(course, match ? match.id : params.get("course") ? courseLessons(course)[0].id : null);
}

init();
