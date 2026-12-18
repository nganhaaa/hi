"use strict";

// Minna no Nihongo I: lesson view, exercises and vocabulary / conjugation trainers.

// ---------- State & refs ----------

const state = {
  lesson: ALL_LESSONS[0].id, // a lesson id, or "all"
  scope: "lesson",           // "lesson" | "upto" (lessons 1…current) | "multi" (ticked lessons)
  lessons: new Set(),
  types: { noun: true, verb: true, adj: true },
  furigana: true,
  romaji: true,
  showHv: true,
  pool: []
};

const $ = (id) => document.getElementById(id);
const refs = {
  scope: [...document.querySelectorAll('input[name="scope"]')],
  lessonSelect: $("lessonSelect"),
  lessonPrev: $("lessonPrev"),
  lessonNext: $("lessonNext"),
  lessonNow: $("lessonNow"),
  lessonPickerWrap: $("lessonPickerWrap"),
  lessonPicker: $("lessonPicker"),
  lessonAll: $("lessonAll"),
  lessonNone: $("lessonNone"),
  typeNoun: $("typeNoun"),
  typeVerb: $("typeVerb"),
  typeAdj: $("typeAdj"),
  toggleFurigana: $("toggleFurigana"),
  toggleRomaji: $("toggleRomaji"),
  toggleHv: $("toggleHv"),
  poolStats: $("poolStats"),
  tabs: [...document.querySelectorAll(".tab")],
  tabBodies: [...document.querySelectorAll(".tabBody")],
  listBody: $("listBody"),
  drillBody: $("drillBody"),

  inputMode: $("inputMode"),
  inputNextBtn: $("inputNextBtn"),
  inputPrompt: $("inputPrompt"),
  inputStreak: $("inputStreak"),
  inputStreakCount: $("inputStreakCount"),
  inputHint: $("inputHint"),
  inputForm: $("inputForm"),
  inputAnswer: $("inputAnswer"),
  inputRevealBtn: $("inputRevealBtn"),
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

  conjScope: $("conjScope"),
  conjForms: $("conjForms"),
  conjPrompt: $("conjPrompt"),
  conjStreak: $("conjStreak"),
  conjStreakCount: $("conjStreakCount"),
  conjAsk: $("conjAsk"),
  conjForm: $("conjForm"),
  conjAnswer: $("conjAnswer"),
  conjRevealBtn: $("conjRevealBtn"),
  conjNextBtn: $("conjNextBtn"),
  conjFeedback: $("conjFeedback")
};

// ---------- Helpers ----------

const lessonName = (l) => `Bài ${l.no}`;
const currentLesson = () => lessonById.get(state.lesson) || null;
// The furthest lesson the learner has reached (for "upto" and conjugation).
const reachedNo = () => (state.lesson === "all" ? ALL_LESSONS.length : currentLesson().no);

// "食べます (たべます) – ăn · HV: thực"
function wordSummary(w) {
  const out = [jaSpan(w.label)];
  if (w.kanji) out.push(` (${w.kana})`);
  out.push(` ${state.romaji ? `${w.romaji} ` : ""}– ${w.meaning}`);
  if (state.showHv && w.hv) out.push(` · HV: ${w.hv}`);
  return out;
}

const typeKey = (w) => (isVerb(w) ? "verb" : isAdj(w) ? "adj" : "noun");

// ---------- Lesson choice & pool ----------

const SAVE_KEY = "mnnLast";
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ lesson: state.lesson }));
  } catch {
    /* storage unavailable */
  }
}

function buildLessonSelect() {
  refs.lessonSelect.replaceChildren(
    ...ALL_LESSONS.map((l) => new Option(`${lessonName(l)} · ${l.title} — ${l.titleVi} (${l.words.length} từ)`, l.id)),
    new Option(`★ Cả giáo trình (${ALL_WORDS.length} từ)`, "all")
  );
  refs.lessonSelect.value = state.lesson;
}

function setLesson(id) {
  state.lesson = id;
  refs.lessonSelect.value = id;
  if (state.scope === "multi") setScope("lesson", false);
  refreshPool();
}

function stepLesson(delta) {
  const ids = ALL_LESSONS.map((l) => l.id);
  const i = state.lesson === "all" ? (delta > 0 ? -1 : ids.length) : ids.indexOf(state.lesson);
  const next = ids[i + delta];
  if (next) setLesson(next);
}

function setScope(scope, refresh = true) {
  state.scope = scope;
  refs.scope.forEach((r) => (r.checked = r.value === scope));
  refs.lessonPickerWrap.classList.toggle("hidden", scope !== "multi");
  if (refresh) refreshPool();
}

function buildLessonPicker() {
  refs.lessonPicker.replaceChildren(
    ...ALL_LESSONS.map((lesson) => {
      const label = el("label", "lessonChip");
      label.title = `${lessonName(lesson)} · ${lesson.title} – ${lesson.titleVi}`;
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = lesson.id;
      box.checked = state.lessons.has(lesson.id);
      box.addEventListener("change", () => {
        box.checked ? state.lessons.add(lesson.id) : state.lessons.delete(lesson.id);
        refreshPool();
      });
      label.append(box, el("span", "", String(lesson.no)));
      return label;
    })
  );
}

function setLessons(ids) {
  state.lessons = new Set(ids);
  [...refs.lessonPicker.querySelectorAll("input")].forEach((b) => (b.checked = state.lessons.has(b.value)));
  refreshPool();
}

// Lessons whose words are being practised.
function poolLessons() {
  if (state.scope === "multi") return ALL_LESSONS.filter((l) => state.lessons.has(l.id));
  if (state.lesson === "all") return ALL_LESSONS;
  if (state.scope === "upto") return ALL_LESSONS.filter((l) => l.no <= reachedNo());
  return [currentLesson()];
}

// Lessons shown in the "Bài học" / "Bài tập" tabs.
const viewLessons = () => (state.scope === "multi" ? poolLessons() : state.lesson === "all" ? ALL_LESSONS : [currentLesson()]);

function renderLessonNow() {
  const ids = ALL_LESSONS.map((l) => l.id);
  refs.lessonPrev.disabled = state.lesson === ids[0];
  refs.lessonNext.disabled = state.lesson === ids[ids.length - 1] || state.lesson === "all";
  const n = state.pool.length;
  let text;
  if (state.scope === "multi") {
    const picked = poolLessons();
    text = picked.length
      ? `Đang ôn ${picked.length} bài: ${picked.map((l) => l.no).join(", ")} · ${n} từ`
      : "Chưa chọn bài nào để ôn — tick các bài ở khung bên trái";
  } else if (state.lesson === "all") {
    text = `Đang học cả giáo trình Minna no Nihongo I · ${n} từ`;
  } else {
    const l = currentLesson();
    text = `${lessonName(l)}/${ALL_LESSONS.length} — ${l.title} · ${l.titleVi} · ${n} từ${state.scope === "upto" ? ` (ôn từ bài 1 đến bài ${l.no})` : ""}`;
  }
  refs.lessonNow.textContent = text;
}

function refreshPool() {
  const lessons = new Set(poolLessons().map((l) => l.id));
  state.pool = ALL_WORDS.filter((w) => lessons.has(w.lesson) && state.types[typeKey(w)]);
  save();
  const verbs = state.pool.filter(isVerb).length;
  refs.poolStats.textContent = state.pool.length
    ? `${state.pool.length} từ, trong đó ${verbs} động từ (cả giáo trình: ${ALL_WORDS.length} từ).`
    : "Chưa có từ nào. Hãy chọn bài / loại từ.";
  renderLessonNow();
  renderLessonView();
  renderDrills();
  buildConjForms();
  renderCurrentTab();
}

// ---------- Tab: Bài học ----------

const lessonView = { meaning: true, playing: null };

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
  const label = "▶ Nghe cả đoạn";
  if (lessonView.playing === btn) {
    lessonView.playing = null;
    btn.textContent = label;
    nodes.forEach((n) => n.classList.remove("playing"));
    return;
  }
  if (lessonView.playing) lessonView.playing.textContent = label;
  lessonView.playing = btn;
  btn.textContent = "■ Dừng";
  lines.forEach((text, i) => {
    const u = utterance(text);
    u.onstart = () => nodes.forEach((n, j) => n.classList.toggle("playing", j === i));
    u.onend = () => {
      if (i !== lines.length - 1) return;
      nodes.forEach((n) => n.classList.remove("playing"));
      if (lessonView.playing === btn) {
        lessonView.playing = null;
        btn.textContent = label;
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
    // The first speaker of each dialogue sits on the left.
    const first = lines[0][0];
    const nodes = lines.map(([who, ja, vi]) => {
      const line = el("button", `dLine ${who === first ? "left" : "right"}`);
      line.type = "button";
      line.title = "Bấm để nghe câu này";
      line.appendChild(jaSpan(who, "who"));
      const body = el("span", "dBody");
      body.append(jaSpan(ja, "dZh"), el("span", "dPy", sentenceRomaji(ja)), el("span", "dVi", vi));
      line.appendChild(body);
      line.addEventListener("click", () => speak(ja, line));
      box.appendChild(line);
      return line;
    });
    play.addEventListener("click", () => playLines(lines.map((l) => l[1]), nodes, play));
    part.appendChild(box);
  });
  return part;
}

function renderLessonNotes(lesson, open) {
  const part = collapsible("Ngữ pháp & mẫu câu (bấm câu để nghe)", open);
  const box = el("ol", "grammarList");
  // Each grammar point is followed directly by its example sentences.
  lesson.grammar.forEach(([point, examples]) => {
    const li = el("li", "grammarPoint");
    li.appendChild(el("p", "grammarText", point));
    examples.forEach(([ja, vi]) => {
      const b = el("button", "sentence");
      b.type = "button";
      b.append(jaSpan(ja, "sZh"), el("span", "sPy", sentenceRomaji(ja)), el("span", "sVi", vi));
      b.addEventListener("click", () => speak(ja, b));
      li.appendChild(b);
    });
    box.appendChild(li);
  });
  part.appendChild(box);
  return part;
}

function renderWordRow(w) {
  const row = el("button", "wordRow jaWordRow");
  row.type = "button";
  row.title = "Bấm để nghe";
  const ja = el("span", "wJa");
  ja.appendChild(el("span", "jp wKana", w.kana));
  if (w.kanji) ja.appendChild(el("span", "jp wKanji", w.kanji));
  const type = el("span", "wType", w.type ? WORD_TYPES[w.type] : "");
  if (w.type) type.classList.add(`t-${w.type}`);
  row.append(
    ja,
    el("span", "wPy", w.romaji),
    el("span", "wMean", w.meaning),
    el("span", "wHv", state.showHv ? w.hv : ""),
    type
  );
  row.addEventListener("click", () => speak(w.kanji || w.kana, row));
  return row;
}

function renderLessonView() {
  const body = refs.listBody;
  body.replaceChildren();
  body.classList.toggle("hideMeaning", !lessonView.meaning);
  body.classList.toggle("hideRomaji", !state.romaji);
  const lessons = viewLessons();
  if (!lessons.length) {
    body.textContent = "Chưa chọn bài nào.";
    return;
  }
  const many = lessons.length > 1;
  lessons.forEach((lesson, i) => {
    const section = el("section", "lessonBlock");
    const h = el("h3");
    h.append(jaSpan(`${lessonName(lesson)} · ${lesson.title}`), el("small", "", lesson.titleVi));
    section.appendChild(h);
    const open = !many || i === 0;
    if (lesson.texts.length) {
      const t = renderTexts(lesson);
      t.open = open;
      section.appendChild(t);
    }
    section.appendChild(renderLessonNotes(lesson, open));
    const words = ALL_WORDS.filter((w) => w.lesson === lesson.id);
    const vocab = collapsible(`Từ vựng (${words.length})`, open);
    const table = el("div", "wordTable");
    words.forEach((w) => table.appendChild(renderWordRow(w)));
    vocab.appendChild(table);
    section.appendChild(vocab);
    body.appendChild(section);
  });
}

// ---------- Tab: Bài tập ----------

// Order follows the JLPT paper: 文字・語彙 → 文法 → 聴解.
const DRILL_KINDS = [
  ["k", "漢字読み · Chọn cách đọc đúng của từ gạch chân"],
  ["h", "表記 · Chọn cách viết bằng chữ Hán của từ gạch chân"],
  ["c", "Chọn từ / cụm từ đúng điền vào chỗ trống"],
  ["s", "言い換え · Chọn câu có nghĩa gần nhất với câu đã cho"],
  ["o", "Sắp xếp các cụm từ thành câu đúng"],
  ["l", "Nghe câu hỏi rồi chọn câu trả lời thích hợp"],
  ["x", "発話表現 · Tình huống: bạn sẽ nói gì?"]
];
const GAP = "（　）";
const unbrace = (text) => text.replace(/[{}]/g, "");

// Sentence whose {part} is underlined (JLPT 漢字読み / 表記 / 言い換え questions).
function markedSpan(text, className = "") {
  const s = el("span", `jp ${className}`.trim());
  text.split(/\{([^}]*)\}/).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const mark = el("u", "n2Hl");
      mark.append(...rubyNodes(part));
      s.appendChild(mark);
    } else s.append(...rubyNodes(part));
  });
  return s;
}

// Sentence with its gap rendered as a slot that can later show the answer.
function gapSentence(text) {
  const wrap = el("span", "jp drillQ");
  const [before, after = null] = text.split(GAP);
  wrap.append(...rubyNodes(before));
  let slot = null;
  if (after !== null) {
    slot = el("span", "gap", "　　");
    wrap.appendChild(slot);
    wrap.append(...rubyNodes(after));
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

// Multiple choice (fill the gap) and listening items share the same answer buttons.
function choiceItem(item, score) {
  const [kind, text, options, vi] = item;
  const listen = kind === "l";
  const marked = kind === "k" || kind === "h" || kind === "s";
  const li = el("li", "drillItem");
  const head = el("div", "drillHead");
  let slot = null;
  let reveal = null;
  if (listen) {
    const play = el("button", "ghost drillPlay", "🔊 Nghe");
    play.type = "button";
    play.addEventListener("click", () => speak(text, play));
    reveal = gapSentence(text).wrap;
    reveal.classList.add("hidden");
    head.append(play, reveal);
  } else if (marked) {
    head.appendChild(markedSpan(text, "drillQ"));
  } else if (kind === "x") {
    // The situation is Vietnamese; only the options are Japanese.
    head.append(el("span", "drillTag", "Tình huống:"), el("span", "drillVi", text));
  } else {
    const q = gapSentence(text);
    slot = q.slot;
    head.appendChild(q.wrap);
  }
  li.appendChild(head);
  const long = listen || kind === "x" || options.some((o) => plainText(o).length > 14);
  const opts = el("div", long ? "drillOpts n2Stack" : "drillOpts");
  const note = el("p", "drillNote hidden", vi);
  let missed = false;
  let done = false;
  shuffle(options.map((o, i) => [o, i === 0])).forEach(([opt, right], k) => {
    const b = el("button", "optionBtn drillOpt");
    b.type = "button";
    // Listening: the options are heard with 🔊, their text stays hidden until answered.
    let row = b;
    if (listen) {
      b.append(el("b", "listenKey", "ABCDEF"[k]), jaSpan(opt, "listenText"));
      row = el("div", "listenRow");
      const play = el("button", "ghost listenPlay", "🔊");
      play.type = "button";
      play.setAttribute("aria-label", "Nghe phương án");
      play.addEventListener("click", () => speak(opt, play));
      row.append(play, b);
    } else b.append(...rubyNodes(opt));
    b.classList.add("jp");
    b.addEventListener("click", () => {
      if (done) return;
      if (!right) {
        missed = true;
        b.classList.add("optionBtnWrong");
        b.disabled = true;
        li.classList.add("missed");
        return;
      }
      done = true;
      b.classList.add("optionBtnCorrect");
      if (slot) slot.replaceChildren(...rubyNodes(opt));
      if (reveal) reveal.classList.remove("hidden");
      li.classList.add("revealed");
      note.classList.remove("hidden");
      li.classList.add(missed ? "doneLate" : "doneOk");
      score.done += 1;
      if (!missed) score.right += 1;
      score.update();
      const spoken = marked ? unbrace(text) : kind === "x" ? opt : slot ? text.replace(GAP, opt) : `${text} ${opt}`;
      speak(spoken);
    });
    opts.appendChild(row);
  });
  li.append(opts, note);
  return li;
}

// Tap the chunks in order to build the sentence.
function orderItem(item, score) {
  const [, chunks, vi] = item;
  const li = el("li", "drillItem");
  const line = el("div", "orderLine jp");
  const bank = el("div", "orderBank");
  const note = el("p", "drillNote hidden", vi);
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
  // Avoid presenting the chunks already in the right order.
  if (chips.length > 1 && chips.every((x, k) => x.i === k)) chips.push(chips.shift());

  const finish = (right) => {
    done = true;
    actions.classList.add("hidden");
    note.classList.remove("hidden");
    line.classList.add(right ? "ok" : "shown");
    li.classList.add(right && !missed ? "doneOk" : "doneLate");
    score.done += 1;
    if (right && !missed) score.right += 1;
    score.update();
    speak(chunks.join(""));
  };
  const render = () => {
    line.replaceChildren(
      ...(placed.length ? placed.map((x) => {
        const b = el("button", "chunk placed");
        b.type = "button";
        b.append(...rubyNodes(x.c));
        b.addEventListener("click", () => {
          if (done) return;
          placed.splice(placed.indexOf(x), 1);
          line.classList.remove("bad");
          actions.classList.add("hidden");
          render();
        });
        return b;
      }) : [el("span", "orderHint", "Bấm các cụm từ bên dưới theo đúng thứ tự…")])
    );
    bank.replaceChildren(
      ...chips.filter((x) => !placed.includes(x)).map((x) => {
        const b = el("button", "chunk jp");
        b.type = "button";
        b.append(...rubyNodes(x.c));
        b.addEventListener("click", () => {
          if (done) return;
          placed.push(x);
          render();
          if (placed.length !== chunks.length) return;
          if (placed.every((p, k) => p.c === chunks[k])) finish(true);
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

function renderLessonDrills(lesson, open) {
  const items = lesson.exercises;
  const part = collapsible(`${lessonName(lesson)} · ${lesson.title} — ${items.length} câu`, open);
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
    list.forEach((it) => ol.appendChild(kind === "o" ? orderItem(it, score) : choiceItem(it, score)));
    no += list.length;
    part.appendChild(ol);
  });
  return part;
}

function renderDrills() {
  const lessons = viewLessons();
  refs.drillBody.replaceChildren(...lessons.map((l, i) => renderLessonDrills(l, i === 0)));
  if (!lessons.length) refs.drillBody.textContent = "Chưa chọn bài nào.";
}

// ---------- Tab: Nhập từ ----------

const inputQ = { word: null, revealed: false, streak: 0 };

function inputPool() {
  const mode = refs.inputMode.value;
  if (mode === "kanji") return state.pool.filter((w) => w.kanji && hasKanji(w.kanji));
  return state.pool;
}

function nextInputQuestion() {
  const pool = inputPool();
  refs.inputAnswer.classList.remove("wrongPrefix");
  setFeedback(refs.inputFeedback, "", true);
  if (!pool.length) {
    inputQ.word = null;
    refs.inputPrompt.textContent = "—";
    refs.inputHint.textContent = "";
    setFeedback(refs.inputFeedback, refs.inputMode.value === "kanji" ? "Không có từ nào viết bằng chữ Hán trong phạm vi này." : "Không có từ nào theo bộ lọc.", false);
    return;
  }
  const w = pickFresh(pool, inputQ.word);
  inputQ.word = w;
  inputQ.revealed = false;
  const mode = refs.inputMode.value;
  const p = refs.inputPrompt;
  p.className = "bigPrompt jpPrompt";
  if (mode === "meaning") {
    p.textContent = w.meaning;
    p.classList.add("meaningPrompt");
    refs.inputHint.textContent = w.type ? `(${WORD_TYPES[w.type]})` : "";
  } else if (mode === "kanji") {
    p.textContent = w.kanji;
    p.classList.add("jp");
    refs.inputHint.textContent = `Nghĩa: ${w.meaning}`;
  } else if (mode === "kana") {
    p.textContent = w.kana;
    p.classList.add("jp");
    refs.inputHint.textContent = `Nghĩa: ${w.meaning}`;
  } else {
    p.textContent = "🔊";
    p.classList.add("listen");
    refs.inputHint.textContent = "Nghe rồi gõ lại từ vừa nghe.";
    speak(w.kanji || w.kana, p);
  }
  refs.inputAnswer.value = "";
}

function submitInput(event) {
  event.preventDefault();
  const w = inputQ.word;
  if (!w || !refs.inputAnswer.value.trim()) return;
  if (answerMatches(w, refs.inputAnswer.value)) {
    if (!inputQ.revealed) inputQ.streak += 1;
    bumpStreak(refs.inputStreak, refs.inputStreakCount, inputQ.streak);
    speak(w.kanji || w.kana);
    nextInputQuestion();
    setFeedback(refs.inputFeedback, ["✓ Đúng: ", ...wordSummary(w)], true);
    return;
  }
  inputQ.streak = 0;
  bumpStreak(refs.inputStreak, refs.inputStreakCount, 0);
  setFeedback(refs.inputFeedback, "Chưa đúng. Thử lại hoặc bấm Ra đáp án.", false);
  refs.inputAnswer.select();
}

function revealInput() {
  const w = inputQ.word;
  if (!w) return;
  inputQ.revealed = true;
  inputQ.streak = 0;
  bumpStreak(refs.inputStreak, refs.inputStreakCount, 0);
  setFeedback(refs.inputFeedback, ["Đáp án: ", ...wordSummary(w)], true);
  refs.inputAnswer.value = w.romaji;
  refs.inputAnswer.classList.remove("wrongPrefix");
  refs.inputAnswer.focus();
  refs.inputAnswer.select();
  speak(w.kanji || w.kana);
}

// ---------- Tab: Trắc nghiệm ----------

const chooseQ = { word: null, answered: false, missed: false, streak: 0 };

function nextChooseQuestion() {
  const mode = refs.chooseMode.value;
  // What the option buttons show.
  const key = mode === "ja2meaning" ? "meaning" : mode === "kanji2kana" ? "kana" : "label";
  refs.chooseOptions.replaceChildren();
  setFeedback(refs.chooseFeedback, "", true);
  const pool = mode === "kanji2kana" ? state.pool.filter((w) => w.kanji && hasKanji(w.kanji)) : state.pool;
  if (!pool.length) {
    chooseQ.word = null;
    refs.choosePrompt.className = "choosePrompt";
    refs.choosePrompt.textContent = mode === "kanji2kana" ? "Không có từ viết bằng chữ Hán trong phạm vi này." : "Không có từ nào theo bộ lọc.";
    return;
  }

  const word = pickFresh(pool, chooseQ.word);
  // Distractors: prefer the current pool, top up from the whole course; never two options
  // that look the same, and never one with the same reading or meaning as the answer.
  const clash = (w) => w.kana === word.kana || w.meaning === word.meaning || w.label === word.label;
  const seen = new Set([word[key]]);
  const distractors = [];
  const sameType = (w) => typeKey(w) === typeKey(word);
  const all = shuffle(ALL_WORDS);
  for (const source of [shuffle(pool).filter(sameType), all.filter(sameType), all]) {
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
  const audio = mode === "audio2ja";
  refs.chooseSpeak.classList.toggle("hidden", !audio);
  const p = refs.choosePrompt;
  p.className = "choosePrompt";
  p.replaceChildren();
  if (mode === "ja2meaning") {
    p.classList.add("jp", "bigJa");
    p.append(word.label);
    if (word.kanji) p.appendChild(el("small", "promptKana", word.kana));
  } else if (mode === "meaning2ja") {
    p.textContent = word.meaning;
  } else if (mode === "kanji2kana") {
    p.classList.add("jp", "bigJa");
    p.textContent = word.kanji;
  } else {
    p.textContent = "Nghe và chọn từ đúng";
    speak(word.kanji || word.kana, refs.chooseSpeak);
  }

  shuffle([word, ...distractors]).forEach((w) => {
    const btn = el("button", "optionBtn");
    btn.type = "button";
    if (key === "meaning") btn.classList.add("meaningOpt");
    else btn.classList.add("jp", "jaOpt");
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
    if (!chooseQ.missed) chooseQ.streak += 1;
    bumpStreak(refs.chooseStreak, refs.chooseStreakCount, chooseQ.streak);
    btn.classList.add("optionBtnCorrect");
    setFeedback(refs.chooseFeedback, ["✓ Đúng: ", ...wordSummary(word)], true);
    speak(word.kanji || word.kana);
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

function renderFlashBack(w) {
  const face = refs.flashBackFace;
  face.replaceChildren(el("span", "jp flashJa", w.label));
  if (w.kanji) face.appendChild(el("span", "jp flashKana", w.kana));
  if (state.romaji) face.appendChild(el("span", "flashPinyin", w.romaji));
  face.appendChild(el("span", "flashMeaning", w.meaning));
  if (state.showHv && w.hv) face.appendChild(el("span", "flashHv", `Hán Việt: ${w.hv}`));
  if (w.type) face.appendChild(el("span", "flashHv", WORD_TYPES[w.type]));
}

function nextFlashQuestion() {
  if (!state.pool.length) {
    flashQ.word = null;
    refs.flashFrontFace.textContent = "Không có từ";
    refs.flashFrontFace.className = "flashMeaning";
    refs.flashBackFace.classList.add("hidden");
    return;
  }
  const w = pickFresh(state.pool, flashQ.word);
  flashQ.word = w;
  flashQ.flipped = false;
  const ja = refs.flashFront.value === "ja";
  refs.flashFrontFace.textContent = ja ? w.label : w.meaning;
  refs.flashFrontFace.className = ja ? "jp flashJa" : "flashMeaning";
  refs.flashBackFace.classList.add("hidden");
  renderFlashBack(w);
}

function flipFlash() {
  if (!flashQ.word) return;
  flashQ.flipped = !flashQ.flipped;
  refs.flashFrontFace.classList.toggle("hidden", flashQ.flipped);
  refs.flashBackFace.classList.toggle("hidden", !flashQ.flipped);
  if (flashQ.flipped) speak(flashQ.word.kanji || flashQ.word.kana);
}

// ---------- Tab: Chia động từ ----------

// Verbs that make no sense with ～たい (not done on purpose).
const NO_TAI = new Set(["あります", "います", "わかります", "できます", "かかります", "いります", "いらっしゃいます",
  "ふります", "のどが かわきます", "おなかが すきます", "たります", "つかれます"]);

const conj = { word: null, form: null, answers: [], revealed: false, streak: 0, picked: new Set(), autoFor: null };

// Verbs and adjectives learnt up to the current lesson (one entry per spelling).
function conjWords() {
  const upto = reachedNo();
  const seen = new Set();
  return ALL_WORDS.filter((w) => {
    if (w.lessonNo > upto || !(isVerb(w) || isAdj(w))) return false;
    const key = `${w.kana}|${w.kanji}|${w.type}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const unlockedForms = () => FORMS.filter((f) => f.from <= reachedNo());

function buildConjForms() {
  const forms = unlockedForms();
  const upto = reachedNo();
  // Default to the forms introduced in this lesson (or everything unlocked when none is new).
  if (conj.autoFor !== upto) {
    conj.autoFor = upto;
    const fresh = forms.filter((f) => f.from === upto);
    conj.picked = new Set((fresh.length ? fresh : forms).map((f) => f.id));
  }
  conj.picked = new Set([...conj.picked].filter((id) => forms.some((f) => f.id === id)));
  refs.conjScope.textContent = forms.length
    ? `Động từ và tính từ đã học từ bài 1 đến bài ${upto} (${conjWords().length} từ). Chọn dạng cần luyện:`
    : "Chia động từ bắt đầu từ bài 4 (～ます / ～ません / ～ました). Hãy chọn bài 4 trở đi.";
  refs.conjForms.replaceChildren(
    ...forms.map((f) => {
      const label = el("label", "chip");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = conj.picked.has(f.id);
      box.addEventListener("change", () => {
        box.checked ? conj.picked.add(f.id) : conj.picked.delete(f.id);
        nextConjQuestion();
      });
      label.append(box, ` ${f.label} `, el("small", "", `(bài ${f.from})`));
      return label;
    })
  );
}

function nextConjQuestion() {
  refs.conjAnswer.value = "";
  refs.conjAnswer.classList.remove("wrongPrefix");
  setFeedback(refs.conjFeedback, "", true);
  const forms = unlockedForms().filter((f) => conj.picked.has(f.id));
  const words = conjWords();
  const pairs = [];
  forms.forEach((f) =>
    words.forEach((w) => {
      if (f.type === "v" ? !isVerb(w) : !isAdj(w)) return;
      if (f.id === "tai" && NO_TAI.has(w.kana)) return;
      pairs.push([w, f]);
    })
  );
  if (!pairs.length) {
    conj.word = null;
    refs.conjPrompt.textContent = "—";
    refs.conjAsk.textContent = forms.length ? "Chưa có từ phù hợp." : "Hãy chọn ít nhất một dạng ở trên.";
    return;
  }
  let pair = pickRandom(pairs);
  if (pairs.length > 1) while (pair[0] === conj.word && pair[1] === conj.form) pair = pickRandom(pairs);
  const [w, f] = pair;
  const { answers, rule } = conjugate(w, f.id);
  Object.assign(conj, { word: w, form: f, answers, rule, revealed: false });
  const p = refs.conjPrompt;
  p.replaceChildren(el("span", "jp conjBase", baseLabel(w)));
  if (w.kanji) p.appendChild(el("span", "jp conjKana", w.kana));
  p.appendChild(el("span", "conjMeaning", `${w.meaning} · ${WORD_TYPES[w.type]}`));
  refs.conjAsk.replaceChildren("Chia sang: ", el("strong", "", f.label));
}

function conjAnswerText() {
  const a = conj.answers[0];
  return a.kanji !== a.kana ? `${a.kanji} (${a.kana})` : a.kana;
}

function submitConj(event) {
  event.preventDefault();
  if (!conj.word || !refs.conjAnswer.value.trim()) return;
  const ok = conj.answers.some((a) => answerMatches(a, refs.conjAnswer.value));
  if (ok) {
    if (!conj.revealed) conj.streak += 1;
    bumpStreak(refs.conjStreak, refs.conjStreakCount, conj.streak);
    const msg = ["✓ Đúng: ", jaSpan(conjAnswerText()), ` · ${toRomaji(conj.answers[0].kana)}`];
    speak(conj.answers[0].kanji);
    nextConjQuestion();
    setFeedback(refs.conjFeedback, msg, true);
    return;
  }
  conj.streak = 0;
  bumpStreak(refs.conjStreak, refs.conjStreakCount, 0);
  setFeedback(refs.conjFeedback, `Chưa đúng. Gợi ý: ${conj.rule}.`, false);
  refs.conjAnswer.select();
}

function revealConj() {
  if (!conj.word) return;
  conj.revealed = true;
  conj.streak = 0;
  bumpStreak(refs.conjStreak, refs.conjStreakCount, 0);
  setFeedback(refs.conjFeedback, ["Đáp án: ", jaSpan(conjAnswerText()), ` · ${toRomaji(conj.answers[0].kana)} — ${conj.rule}`], true);
  speak(conj.answers[0].kanji);
  refs.conjAnswer.focus();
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
  if (tab === "conj") nextConjQuestion();
}

function switchTab(name) {
  refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
  renderCurrentTab();
}

function bindEvents() {
  refs.scope.forEach((radio) =>
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      if (radio.value === "multi" && !state.lessons.size) {
        state.lessons = new Set([state.lesson === "all" ? ALL_LESSONS[0].id : state.lesson]);
        buildLessonPicker();
      }
      setScope(radio.value);
    })
  );
  refs.lessonSelect.addEventListener("change", () => setLesson(refs.lessonSelect.value));
  refs.lessonPrev.addEventListener("click", () => stepLesson(-1));
  refs.lessonNext.addEventListener("click", () => stepLesson(1));
  refs.lessonAll.addEventListener("click", () => setLessons(ALL_LESSONS.map((l) => l.id)));
  refs.lessonNone.addEventListener("click", () => setLessons([]));
  [["typeNoun", "noun"], ["typeVerb", "verb"], ["typeAdj", "adj"]].forEach(([id, key]) =>
    refs[id].addEventListener("change", () => {
      state.types[key] = refs[id].checked;
      refreshPool();
    })
  );
  refs.toggleFurigana.addEventListener("change", () => {
    state.furigana = refs.toggleFurigana.checked;
    document.body.classList.toggle("noFurigana", !state.furigana);
  });
  // Two synced checkboxes: the options panel and the lesson tab's own bar.
  const setRomaji = (on) => {
    state.romaji = on;
    refs.toggleRomaji.checked = on;
    $("lvRomaji").checked = on;
    refs.listBody.classList.toggle("hideRomaji", !on);
    if (flashQ.word) renderFlashBack(flashQ.word);
  };
  refs.toggleRomaji.addEventListener("change", () => setRomaji(refs.toggleRomaji.checked));
  $("lvRomaji").addEventListener("change", (e) => setRomaji(e.target.checked));
  refs.toggleHv.addEventListener("change", () => {
    state.showHv = refs.toggleHv.checked;
    renderLessonView();
    if (flashQ.word) renderFlashBack(flashQ.word);
  });
  $("lvMeaning").addEventListener("change", (e) => {
    lessonView.meaning = e.target.checked;
    refs.listBody.classList.toggle("hideMeaning", !lessonView.meaning);
  });

  refs.tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));

  refs.inputNextBtn.addEventListener("click", nextInputQuestion);
  refs.inputMode.addEventListener("change", nextInputQuestion);
  refs.inputForm.addEventListener("submit", submitInput);
  refs.inputRevealBtn.addEventListener("click", revealInput);
  refs.inputPrompt.addEventListener("click", () => inputQ.word && speak(inputQ.word.kanji || inputQ.word.kana, refs.inputPrompt));
  refs.inputAnswer.addEventListener("input", () => {
    const w = inputQ.word;
    refs.inputAnswer.classList.toggle("wrongPrefix", !!w && !answerPrefix(w, refs.inputAnswer.value));
  });

  refs.chooseNextBtn.addEventListener("click", nextChooseQuestion);
  refs.chooseMode.addEventListener("change", nextChooseQuestion);
  refs.chooseSpeak.addEventListener("click", () => chooseQ.word && speak(chooseQ.word.kanji || chooseQ.word.kana, refs.chooseSpeak));

  refs.flashNextBtn.addEventListener("click", nextFlashQuestion);
  refs.flashFront.addEventListener("change", nextFlashQuestion);
  refs.flashCard.addEventListener("click", flipFlash);
  refs.flashSpeak.addEventListener("click", () => flashQ.word && speak(flashQ.word.kanji || flashQ.word.kana, refs.flashSpeak));

  refs.conjForm.addEventListener("submit", submitConj);
  refs.conjRevealBtn.addEventListener("click", revealConj);
  refs.conjNextBtn.addEventListener("click", nextConjQuestion);
  refs.conjPrompt.addEventListener("click", () => conj.word && speak(conj.word.kanji || conj.word.kana, refs.conjPrompt));
  refs.conjAnswer.addEventListener("input", () => {
    const v = refs.conjAnswer.value;
    refs.conjAnswer.classList.toggle("wrongPrefix", !!conj.word && !conj.answers.some((a) => answerPrefix(a, v)));
  });
}

// ---------- Collapsible options panel ----------

const SIDEBAR_KEY = "mnnSidebarHidden";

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
  $("controlsToggle").addEventListener("click", () => setSidebar(!collapsed()));
  $("controlsTitle").addEventListener("click", () => collapsed() && setSidebar(false));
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
  // lessons.html?lesson=m3 opens a lesson; without it, reopen the last one.
  const params = new URLSearchParams(location.search);
  const wanted = [params.get("lesson"), loadSaved().lesson].find((id) => id === "all" || lessonById.has(id));
  state.lesson = wanted || ALL_LESSONS[0].id;
  state.lessons = new Set([state.lesson === "all" ? ALL_LESSONS[0].id : state.lesson]);
  buildLessonSelect();
  buildLessonPicker();
  bindEvents();
  const tab = params.get("tab");
  if (tab && refs.tabs.some((t) => t.dataset.tab === tab)) {
    refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${tab}`));
  }
  refreshPool();
}

init();
