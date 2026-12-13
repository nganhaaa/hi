"use strict";

// Mimikara Oboeru N2 · Từ vựng: unit view (word cards with collocations and examples),
// exercises and vocabulary trainers. Uses the helpers in common.js (romaji, furigana, speech).

// ---------- Data ----------

const N2_TYPE_NAMES = { ...WORD_TYPES, "": "Danh từ", s: "Danh từ · する", adv: "Phó từ" };

// All 14 units of the book; only those whose word file (n2-uXX.js) is loaded are "ready".
const ALL_UNITS = N2_UNITS.map((u) => ({
  ...u,
  words: N2_WORDS[u.id] || [],
  exercises: (typeof N2_EXERCISES !== "undefined" && N2_EXERCISES[u.id]) || []
}));
const UNITS = ALL_UNITS.filter((u) => u.words.length);
const unitById = new Map(UNITS.map((u) => [u.id, u]));

const SENSE_NO = "①②③④⑤";

// Words carry their number in the book (001–1160): the unit's first number + position.
const WORDS = UNITS.flatMap((u) =>
  u.words.map(([kana, kanji = "", meaning, hv = "", type = "", colls = [], ex = "", exVi = "", rel = ""], i) => {
    const wordNo = u.from + i;
    // Several senses: the meaning slot holds [[meaning, [collocations], [[example, Vietnamese], …]], …].
    // One sense: meaning / collocations / example (one as two strings, or several as [[ja, vi], …]).
    const senses = Array.isArray(meaning)
      ? meaning.map(([m, c = [], e = []]) => ({ meaning: m, colls: c, exs: e }))
      : [{ meaning, colls, exs: Array.isArray(ex) ? ex : ex ? [[ex, exVi]] : [] }];
    return {
      id: `${u.id}-${i}`, unit: u.id, unitNo: u.no, no: wordNo,
      kana, kanji, label: kanji || kana, hv, type, rel, senses,
      meaning: senses.length > 1 ? senses.map((x, k) => `${SENSE_NO[k]} ${x.meaning}`).join(" ") : senses[0].meaning,
      colls: senses.flatMap((x) => x.colls),
      exs: senses.flatMap((x) => x.exs),
      romaji: toRomaji(kana)
    };
  })
);

const typeKey = (w) => (isVerb(w) ? "verb" : isAdj(w) ? "adj" : w.type === "adv" ? "adv" : "noun");
const noText = (w) => String(w.no).padStart(3, "0");
const unbrace = (text) => text.replace(/[{}]/g, "");
// Single words are read from their kana so the speech engine never picks a wrong kanji reading.
const sayWord = (w, node) => speak(w.kana, node);

// ---------- State & refs ----------

const state = {
  unit: UNITS[0].id, // a unit id, or "all"
  scope: "unit",     // "unit" | "upto" (units 1…current) | "multi" (ticked units)
  units: new Set(),
  types: { noun: true, verb: true, adj: true, adv: true },
  romaji: false,
  pool: []
};

const $ = (id) => document.getElementById(id);
const refs = {
  scope: [...document.querySelectorAll('input[name="scope"]')],
  unitSelect: $("unitSelect"),
  unitPrev: $("unitPrev"),
  unitNext: $("unitNext"),
  unitNow: $("unitNow"),
  unitPickerWrap: $("unitPickerWrap"),
  unitPicker: $("unitPicker"),
  poolStats: $("poolStats"),
  tabs: [...document.querySelectorAll(".tab")],
  tabBodies: [...document.querySelectorAll(".tabBody")],
  listBody: $("listBody"),
  drillBody: $("drillBody"),

  inputMode: $("inputMode"),
  inputPrompt: $("inputPrompt"),
  inputStreak: $("inputStreak"),
  inputStreakCount: $("inputStreakCount"),
  inputHint: $("inputHint"),
  inputForm: $("inputForm"),
  inputAnswer: $("inputAnswer"),
  inputFeedback: $("inputFeedback"),

  chooseMode: $("chooseMode"),
  choosePrompt: $("choosePrompt"),
  chooseSpeak: $("chooseSpeak"),
  chooseOptions: $("chooseOptions"),
  chooseFeedback: $("chooseFeedback"),
  chooseStreak: $("chooseStreak"),
  chooseStreakCount: $("chooseStreakCount"),

  flashFront: $("flashFront"),
  flashCard: $("flashCard"),
  flashFrontFace: $("flashFrontFace"),
  flashBackFace: $("flashBackFace")
};

// ---------- Helpers ----------

const unitName = (u) => `Unit ${u.no}`;
const currentUnit = () => unitById.get(state.unit) || null;

// Sentence with furigana where {…} marks the studied word (bold in examples, underlined in drills).
function markedSpan(text, className = "", tag = "b") {
  const s = el("span", `jp ${className}`.trim());
  text.split(/\{([^}]*)\}/).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const mark = el(tag, "n2Hl");
      mark.append(...rubyNodes(part));
      s.appendChild(mark);
    } else s.append(...rubyNodes(part));
  });
  return s;
}

// "人生 (じんせい) jinsei – cuộc đời · HV: nhân sinh"
function wordSummary(w) {
  const out = [jaSpan(w.label)];
  if (w.kanji) out.push(` (${w.kana})`);
  out.push(` ${state.romaji ? `${w.romaji} ` : ""}– ${w.meaning}`);
  if (w.hv && $("toggleHv").checked) out.push(` · HV: ${w.hv}`);
  return out;
}

// ---------- Unit choice & pool ----------

const SAVE_KEY = "n2Last";
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ unit: state.unit }));
  } catch {
    /* storage unavailable */
  }
}

function buildUnitSelect() {
  refs.unitSelect.replaceChildren(
    ...ALL_UNITS.map((u) => {
      const ready = u.words.length > 0;
      const o = new Option(`${unitName(u)} · ${u.title} — ${u.titleVi} (${ready ? `${u.words.length} từ` : "đang soạn"})`, u.id);
      o.disabled = !ready;
      return o;
    }),
    new Option(`★ Cả sách (${WORDS.length} từ)`, "all")
  );
  refs.unitSelect.value = state.unit;
}

function setUnit(id) {
  state.unit = id;
  refs.unitSelect.value = id;
  if (state.scope === "multi") setScope("unit", false);
  refreshPool();
}

function stepUnit(delta) {
  const ids = UNITS.map((u) => u.id);
  const i = state.unit === "all" ? (delta > 0 ? -1 : ids.length) : ids.indexOf(state.unit);
  const next = ids[i + delta];
  if (next) setUnit(next);
}

function setScope(scope, refresh = true) {
  state.scope = scope;
  refs.scope.forEach((r) => (r.checked = r.value === scope));
  refs.unitPickerWrap.classList.toggle("hidden", scope !== "multi");
  if (refresh) refreshPool();
}

function buildUnitPicker() {
  refs.unitPicker.replaceChildren(
    ...UNITS.map((u) => {
      const label = el("label", "lessonChip");
      label.title = `${unitName(u)} · ${u.title} – ${u.titleVi}`;
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = u.id;
      box.checked = state.units.has(u.id);
      box.addEventListener("change", () => {
        box.checked ? state.units.add(u.id) : state.units.delete(u.id);
        refreshPool();
      });
      label.append(box, el("span", "", String(u.no)));
      return label;
    })
  );
}

function setUnits(ids) {
  state.units = new Set(ids);
  [...refs.unitPicker.querySelectorAll("input")].forEach((b) => (b.checked = state.units.has(b.value)));
  refreshPool();
}

// Units whose words are being practised.
function poolUnits() {
  if (state.scope === "multi") return UNITS.filter((u) => state.units.has(u.id));
  if (state.unit === "all") return UNITS;
  if (state.scope === "upto") return UNITS.filter((u) => u.no <= currentUnit().no);
  return [currentUnit()];
}

// Units shown in the "Từ vựng" / "Bài tập" tabs.
const viewUnits = () => (state.scope === "multi" ? poolUnits() : state.unit === "all" ? UNITS : [currentUnit()]);

function renderUnitNow() {
  const ids = UNITS.map((u) => u.id);
  refs.unitPrev.disabled = state.unit === ids[0];
  refs.unitNext.disabled = state.unit === ids[ids.length - 1] || state.unit === "all";
  const n = state.pool.length;
  let text;
  if (state.scope === "multi") {
    const picked = poolUnits();
    text = picked.length
      ? `Đang ôn ${picked.length} unit: ${picked.map((u) => u.no).join(", ")} · ${n} từ`
      : "Chưa chọn unit nào để ôn — tick các unit ở khung bên trái";
  } else if (state.unit === "all") {
    text = `Đang học cả sách Mimikara Oboeru N2 · ${n} từ`;
  } else {
    const u = currentUnit();
    text = `${unitName(u)}/${ALL_UNITS.length} — ${u.title} · ${u.titleVi} · ${n} từ${state.scope === "upto" ? ` (ôn từ unit 1 đến unit ${u.no})` : ""}`;
  }
  refs.unitNow.textContent = text;
}

function refreshPool() {
  const units = new Set(poolUnits().map((u) => u.id));
  state.pool = WORDS.filter((w) => units.has(w.unit) && state.types[typeKey(w)]);
  save();
  refs.poolStats.textContent = state.pool.length
    ? `${state.pool.length} từ để luyện (cả sách: ${UNITS.length < ALL_UNITS.length ? `đã soạn ${UNITS.length}/${ALL_UNITS.length} unit, ` : ""}${WORDS.length} từ, ${UNITS.reduce((n, u) => n + u.exercises.length, 0)} câu bài tập).`
    : "Chưa có từ nào. Hãy chọn unit / loại từ.";
  renderUnitNow();
  renderUnitView();
  renderDrills();
  renderCurrentTab();
}

// ---------- Tab: Từ vựng ----------

function collapsible(title, open = true) {
  const d = el("details", "lessonPart");
  d.open = open;
  d.appendChild(el("summary", "", title));
  return d;
}

function wordCard(w) {
  const card = el("article", "n2Word");
  const head = el("div", "n2Head");
  const ja = el("button", "n2Ja");
  ja.type = "button";
  ja.title = "Bấm để nghe";
  ja.appendChild(el("span", "jp n2Label", w.label));
  if (w.kanji) ja.appendChild(el("span", "jp n2Kana", w.kana));
  ja.addEventListener("click", () => sayWord(w, ja));
  head.append(el("span", "n2No", noText(w)), ja, el("span", "n2Romaji", w.romaji));
  head.appendChild(el("span", `wType t-${w.type || "n"}`, N2_TYPE_NAMES[w.type]));
  card.appendChild(head);

  const single = w.senses.length === 1;
  const mean = el("p", "n2Mean");
  if (single) mean.appendChild(el("span", "n2MeanText", w.meaning));
  if (w.hv) mean.appendChild(el("span", "n2Hv", `Hán Việt: ${w.hv}`));
  if (mean.childNodes.length) card.appendChild(mean);

  // Each sense gets its own meaning line, collocations and examples (①, ②… when there are several).
  w.senses.forEach((sense, k) => {
    const box = single ? card : el("div", "n2Sense");
    if (!single) {
      const h = el("p", "n2SenseHead");
      h.append(el("span", "n2SenseNo", SENSE_NO[k]), el("span", "n2MeanText", sense.meaning));
      box.appendChild(h);
    }
    if (sense.colls.length) {
      const row = el("div", "n2Row n2Colls");
      row.appendChild(el("span", "n2Tag", "Cụm hay dùng"));
      sense.colls.forEach((c) => {
        const b = el("button", "n2Coll");
        b.type = "button";
        b.title = "Bấm để nghe";
        b.appendChild(jaSpan(c));
        b.addEventListener("click", () => speak(c, b));
        row.appendChild(b);
      });
      box.appendChild(row);
    }
    sense.exs.forEach(([ja, vi], j) => {
      const ex = el("button", "n2Ex");
      ex.type = "button";
      ex.title = "Bấm để nghe câu ví dụ";
      ex.append(el("span", "n2Tag", sense.exs.length > 1 ? `Ví dụ ${j + 1}` : "Ví dụ"), markedSpan(ja, "n2ExJa"), el("span", "n2ExVi", vi));
      ex.addEventListener("click", () => speak(unbrace(ja), ex));
      box.appendChild(ex);
    });
    if (!single) card.appendChild(box);
  });
  if (w.rel) {
    const rel = el("p", "n2Row n2Rel");
    rel.append(el("span", "n2Tag", "Từ liên quan"), jaSpan(w.rel));
    card.appendChild(rel);
  }
  return card;
}

function renderUnitView() {
  const body = refs.listBody;
  body.replaceChildren();
  const units = viewUnits();
  if (!units.length) {
    body.textContent = "Chưa chọn unit nào.";
    return;
  }
  const many = units.length > 1;
  units.forEach((u, i) => {
    const section = el("section", "lessonBlock");
    const h = el("h3");
    h.append(jaSpan(`${unitName(u)} · ${u.title}`), el("small", "", u.titleVi));
    section.appendChild(h);
    const words = WORDS.filter((w) => w.unit === u.id);
    const part = collapsible(`Từ vựng ${noText(words[0])}–${noText(words[words.length - 1])} (${words.length} từ)`, !many || i === 0);
    const grid = el("div", "n2Grid");
    words.forEach((w) => grid.appendChild(wordCard(w)));
    part.appendChild(grid);
    section.appendChild(part);
    body.appendChild(section);
  });
}

// ---------- Tab: Bài tập ----------

const DRILL_KINDS = [
  ["c", "Chọn từ thích hợp nhất điền vào chỗ trống（　）"],
  ["s", "Chọn từ / cụm từ có nghĩa gần nhất với phần gạch chân"],
  ["u", "Chọn câu dùng từ đã cho đúng nhất"]
];
const GAP = "（　）";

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

// All three kinds are multiple choice; only the question and the option layout differ.
function drillItem(item, score) {
  const [kind, text, options, vi] = item;
  const li = el("li", "drillItem");
  const head = el("div", "drillHead");
  let slot = null;
  if (kind === "c") {
    const q = gapSentence(text);
    slot = q.slot;
    head.appendChild(q.wrap);
  } else if (kind === "s") {
    head.appendChild(markedSpan(text, "drillQ", "u"));
  } else {
    head.appendChild(jaSpan(text, "drillQ n2UseWord"));
  }
  li.appendChild(head);
  const opts = el("div", kind === "u" ? "drillOpts n2Stack" : "drillOpts");
  const note = el("p", "drillNote hidden", vi);
  let missed = false;
  let done = false;
  shuffle(options.map((o, i) => [o, i === 0])).forEach(([opt, right]) => {
    const b = el("button", "optionBtn drillOpt jp");
    b.type = "button";
    b.append(...rubyNodes(opt));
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
      note.classList.remove("hidden");
      li.classList.add(missed ? "doneLate" : "doneOk");
      score.done += 1;
      if (!missed) score.right += 1;
      score.update();
      speak(kind === "c" ? text.replace(GAP, opt) : kind === "s" ? unbrace(text) : opt);
    });
    opts.appendChild(b);
  });
  li.append(opts, note);
  return li;
}

function renderUnitDrills(unit, open) {
  const items = unit.exercises;
  const part = collapsible(`${unitName(unit)} · ${unit.title} — ${items.length} câu`, open);
  part.classList.add("drillLesson");
  const score = makeScore(items.length);
  const reset = el("button", "ghost drillReset", "↺ Làm lại cả unit");
  reset.type = "button";
  reset.addEventListener("click", () => part.replaceWith(renderUnitDrills(unit, true)));
  const bar = el("div", "drillBar");
  bar.append(score.box, reset);
  part.appendChild(bar);
  let no = 0;
  DRILL_KINDS.forEach(([kind, title], k) => {
    const list = items.filter((it) => it[0] === kind);
    if (!list.length) return;
    part.appendChild(el("h4", "drillTitle", `問題${k + 1}. ${title}`));
    const ol = el("ol", "drillList");
    ol.start = no + 1;
    list.forEach((it) => ol.appendChild(drillItem(it, score)));
    no += list.length;
    part.appendChild(ol);
  });
  return part;
}

function renderDrills() {
  const units = viewUnits();
  refs.drillBody.replaceChildren(...units.map((u, i) => renderUnitDrills(u, i === 0)));
  if (!units.length) refs.drillBody.textContent = "Chưa chọn unit nào.";
}

// ---------- Tab: Nhập từ ----------

const inputQ = { word: null, ex: null, revealed: false, streak: 0 };

function inputPool() {
  if (refs.inputMode.value === "kanji") return state.pool.filter((w) => w.kanji && hasKanji(w.kanji));
  if (refs.inputMode.value === "example") return state.pool.filter((w) => w.exs.length);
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
    refs.inputHint.textContent = `(${N2_TYPE_NAMES[w.type]}${w.hv ? ` · HV: ${w.hv}` : ""})`;
  } else if (mode === "kanji") {
    p.textContent = w.kanji;
    p.classList.add("jp");
    refs.inputHint.textContent = `Nghĩa: ${w.meaning}`;
  } else if (mode === "example") {
    // The example sentence with the studied word hidden; the answer is the word in its dictionary form.
    inputQ.ex = pickRandom(w.exs);
    p.replaceChildren(markedSpan(inputQ.ex[0].replace(/\{[^}]*\}/g, "{＿＿}"), "n2InputEx"));
    p.classList.add("exPrompt");
    refs.inputHint.textContent = `${inputQ.ex[1]} → gõ từ ở dạng gốc (${N2_TYPE_NAMES[w.type]})`;
  } else {
    p.textContent = "🔊";
    p.classList.add("listen");
    refs.inputHint.textContent = "Nghe rồi gõ lại từ vừa nghe.";
    sayWord(w, p);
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
    sayWord(w);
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
  sayWord(w);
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
  // Distractors: same part of speech first (current pool, then the whole book); never two options
  // that look the same, and never one with the same reading or meaning as the answer.
  const clash = (w) => w.kana === word.kana || w.meaning === word.meaning || w.label === word.label;
  const seen = new Set([word[key]]);
  const distractors = [];
  const sameType = (w) => typeKey(w) === typeKey(word);
  const all = shuffle(WORDS);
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
  refs.chooseSpeak.classList.toggle("hidden", mode !== "audio2ja");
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
    sayWord(word, refs.chooseSpeak);
  }

  shuffle([word, ...distractors]).forEach((w) => {
    const btn = el("button", "optionBtn");
    btn.type = "button";
    btn.classList.add(...(key === "meaning" ? ["meaningOpt"] : ["jp", "jaOpt"]));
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
    sayWord(word);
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
  const meta = [N2_TYPE_NAMES[w.type]];
  if (w.hv && $("toggleHv").checked) meta.unshift(`Hán Việt: ${w.hv}`);
  face.appendChild(el("span", "flashHv", meta.join(" · ")));
  if (w.colls.length) face.appendChild(jaSpan(w.colls.join("・"), "n2FlashColl"));
  if (w.exs.length) face.append(markedSpan(w.exs[0][0], "n2FlashEx"), el("span", "n2FlashExVi", w.exs[0][1]));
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
  refs.flashFrontFace.classList.remove("hidden");
  refs.flashBackFace.classList.add("hidden");
  renderFlashBack(w);
}

function flipFlash() {
  if (!flashQ.word) return;
  flashQ.flipped = !flashQ.flipped;
  refs.flashFrontFace.classList.toggle("hidden", flashQ.flipped);
  refs.flashBackFace.classList.toggle("hidden", !flashQ.flipped);
  if (flashQ.flipped) sayWord(flashQ.word);
}

// ---------- Tabs & wiring ----------

const activeTab = () => document.querySelector(".tab.active")?.dataset.tab;

function renderCurrentTab() {
  const tab = activeTab();
  if (tab === "input") nextInputQuestion();
  if (tab === "choose") nextChooseQuestion();
  if (tab === "flash") nextFlashQuestion();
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
      if (radio.value === "multi" && !state.units.size) {
        state.units = new Set([state.unit === "all" ? UNITS[0].id : state.unit]);
        buildUnitPicker();
      }
      setScope(radio.value);
    })
  );
  refs.unitSelect.addEventListener("change", () => setUnit(refs.unitSelect.value));
  refs.unitPrev.addEventListener("click", () => stepUnit(-1));
  refs.unitNext.addEventListener("click", () => stepUnit(1));
  $("unitAll").addEventListener("click", () => setUnits(UNITS.map((u) => u.id)));
  $("unitNone").addEventListener("click", () => setUnits([]));
  [["typeNoun", "noun"], ["typeVerb", "verb"], ["typeAdj", "adj"], ["typeAdv", "adv"]].forEach(([id, key]) =>
    $(id).addEventListener("change", () => {
      state.types[key] = $(id).checked;
      refreshPool();
    })
  );

  // Display toggles are classes on <body>, so nothing needs re-rendering.
  const bodyToggle = (id, cls, invert = true) => {
    const apply = () => document.body.classList.toggle(cls, invert ? !$(id).checked : $(id).checked);
    $(id).addEventListener("change", apply);
    apply();
  };
  bodyToggle("toggleFurigana", "noFurigana");
  bodyToggle("toggleHv", "hideHv");
  bodyToggle("toggleColl", "hideColl");
  bodyToggle("toggleEx", "hideEx");
  // Two synced checkboxes each: the options panel and the word tab's own bar.
  const sync = (a, b, apply) => {
    const set = (on) => {
      $(a).checked = on;
      $(b).checked = on;
      apply(on);
    };
    $(a).addEventListener("change", () => set($(a).checked));
    $(b).addEventListener("change", () => set($(b).checked));
    set($(a).checked);
  };
  sync("toggleRomaji", "lvRomaji", (on) => {
    state.romaji = on;
    document.body.classList.toggle("hideRomaji", !on);
    if (flashQ.word) renderFlashBack(flashQ.word);
  });
  sync("toggleMeaning", "lvMeaning", (on) => document.body.classList.toggle("hideMeaning", !on));
  $("toggleHv").addEventListener("change", () => flashQ.word && renderFlashBack(flashQ.word));

  refs.tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));

  $("inputNextBtn").addEventListener("click", nextInputQuestion);
  refs.inputMode.addEventListener("change", nextInputQuestion);
  refs.inputForm.addEventListener("submit", submitInput);
  $("inputRevealBtn").addEventListener("click", revealInput);
  refs.inputPrompt.addEventListener("click", () => {
    const w = inputQ.word;
    if (!w) return;
    if (refs.inputMode.value === "example") speak(unbrace(inputQ.ex[0]), refs.inputPrompt);
    else sayWord(w, refs.inputPrompt);
  });
  refs.inputAnswer.addEventListener("input", () => {
    const w = inputQ.word;
    refs.inputAnswer.classList.toggle("wrongPrefix", !!w && !answerPrefix(w, refs.inputAnswer.value));
  });

  $("chooseNextBtn").addEventListener("click", nextChooseQuestion);
  refs.chooseMode.addEventListener("change", nextChooseQuestion);
  refs.chooseSpeak.addEventListener("click", () => chooseQ.word && sayWord(chooseQ.word, refs.chooseSpeak));

  $("flashNextBtn").addEventListener("click", nextFlashQuestion);
  refs.flashFront.addEventListener("change", nextFlashQuestion);
  refs.flashCard.addEventListener("click", flipFlash);
  $("flashSpeak").addEventListener("click", () => flashQ.word && sayWord(flashQ.word, $("flashSpeak")));
}

// ---------- Collapsible options panel ----------

const SIDEBAR_KEY = "n2SidebarHidden";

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
  // n2.html?unit=n2-3 opens a unit; without it, reopen the last one.
  const params = new URLSearchParams(location.search);
  const wanted = [params.get("unit"), loadSaved().unit].find((id) => id === "all" || unitById.has(id));
  state.unit = wanted || UNITS[0].id;
  state.units = new Set([state.unit === "all" ? UNITS[0].id : state.unit]);
  buildUnitSelect();
  buildUnitPicker();
  bindEvents();
  const tab = params.get("tab");
  if (tab && refs.tabs.some((t) => t.dataset.tab === tab)) {
    refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${tab}`));
  }
  refreshPool();
}

init();
