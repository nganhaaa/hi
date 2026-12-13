"use strict";

// Shinkanzen Master N2 · Ngữ pháp: lesson view (grammar cards), exercises, quiz and flashcards.
// Uses the helpers in common.js (furigana, speech, shuffle, el…).

// ---------- Data ----------

const LESSONS = N2G_LESSONS.map((l) => ({
  ...l,
  exercises: (typeof N2G_EXERCISES !== "undefined" && N2G_EXERCISES[l.id]) || []
}));
const gLessonById = new Map(LESSONS.map((l) => [l.id, l]));

// Grammar points numbered through the whole book (1, 2, …).
let pointNo = 0;
const POINTS = LESSONS.flatMap((l) =>
  l.points.map(([pattern, meaning, conn = "", note = "", exs = [], rel = ""], i) => {
    pointNo += 1;
    return { id: `${l.id}-${i}`, lesson: l.id, lessonNo: l.no, no: pointNo, pattern, meaning, conn, note, exs, rel };
  })
);
const unbrace = (text) => text.replace(/[{}]/g, "");

// ---------- State & refs ----------

const state = { lesson: LESSONS[0].id, scope: "lesson", pool: [] };

const $ = (id) => document.getElementById(id);
const refs = {
  scope: [...document.querySelectorAll('input[name="scope"]')],
  lessonSelect: $("lessonSelect"),
  lessonPrev: $("lessonPrev"),
  lessonNext: $("lessonNext"),
  lessonNow: $("lessonNow"),
  poolStats: $("poolStats"),
  tabs: [...document.querySelectorAll(".tab")],
  tabBodies: [...document.querySelectorAll(".tabBody")],
  listBody: $("listBody"),
  drillBody: $("drillBody"),
  chooseMode: $("chooseMode"),
  choosePrompt: $("choosePrompt"),
  chooseHint: $("chooseHint"),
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

const lessonName = (l) => `Bài ${l.no}`;
const currentLesson = () => gLessonById.get(state.lesson) || null;

// Sentence with furigana where {…} marks the grammar form (bold).
function markedSpan(text, className = "") {
  const s = el("span", `jp ${className}`.trim());
  text.split(/\{([^}]*)\}/).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const b = el("b", "n2Hl");
      b.append(...rubyNodes(part));
      s.appendChild(b);
    } else s.append(...rubyNodes(part));
  });
  return s;
}

function collapsible(title, open = true) {
  const d = el("details", "lessonPart");
  d.open = open;
  d.appendChild(el("summary", "", title));
  return d;
}

// ---------- Lesson choice & pool ----------

const SAVE_KEY = "n2gLast";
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
    ...LESSONS.map((l) => new Option(`${lessonName(l)} · ${l.title} — ${l.titleVi} (${l.points.length} mẫu)`, l.id)),
    new Option(`★ Cả sách (${POINTS.length} mẫu)`, "all")
  );
  refs.lessonSelect.value = state.lesson;
}

function setLesson(id) {
  state.lesson = id;
  refs.lessonSelect.value = id;
  refreshPool();
}

function stepLesson(delta) {
  const ids = LESSONS.map((l) => l.id);
  const i = state.lesson === "all" ? (delta > 0 ? -1 : ids.length) : ids.indexOf(state.lesson);
  const next = ids[i + delta];
  if (next) setLesson(next);
}

const viewLessons = () => (state.lesson === "all" ? LESSONS : [currentLesson()]);
function poolLessons() {
  if (state.lesson === "all") return LESSONS;
  if (state.scope === "upto") return LESSONS.filter((l) => l.no <= currentLesson().no);
  return [currentLesson()];
}

function refreshPool() {
  const ids = new Set(poolLessons().map((l) => l.id));
  state.pool = POINTS.filter((p) => ids.has(p.lesson));
  save();
  const lessonIds = LESSONS.map((l) => l.id);
  refs.lessonPrev.disabled = state.lesson === lessonIds[0];
  refs.lessonNext.disabled = state.lesson === lessonIds[lessonIds.length - 1] || state.lesson === "all";
  const l = currentLesson();
  refs.lessonNow.textContent = state.lesson === "all"
    ? `Đang học cả sách · ${POINTS.length} mẫu ngữ pháp`
    : `${lessonName(l)}/${LESSONS.length} — ${l.title} · ${l.titleVi} · ${l.points.length} mẫu${state.scope === "upto" ? ` (luyện từ bài 1 đến bài ${l.no}: ${state.pool.length} mẫu)` : ""}`;
  refs.poolStats.textContent = `${state.pool.length} mẫu để luyện (cả sách: ${POINTS.length} mẫu, ${LESSONS.reduce((n, x) => n + x.exercises.length, 0)} câu bài tập).`;
  renderLessonView();
  renderDrills();
  renderCurrentTab();
}

// ---------- Tab: Ngữ pháp ----------

function pointCard(p) {
  const card = el("article", "n2Word gPoint");
  const head = el("div", "n2Head");
  const pat = el("button", "n2Ja");
  pat.type = "button";
  pat.title = "Bấm để nghe";
  pat.appendChild(jaSpan(p.pattern, "n2Label gPattern"));
  pat.addEventListener("click", () => speak(p.pattern, pat));
  head.append(el("span", "n2No", String(p.no)), pat);
  card.appendChild(head);
  card.appendChild(el("p", "n2Mean n2MeanText", p.meaning));
  if (p.conn) {
    const row = el("p", "n2Row gConn");
    row.append(el("span", "n2Tag", "Cách nối"), jaSpan(p.conn, "gConnText"));
    card.appendChild(row);
  }
  if (p.note) card.appendChild(el("p", "gNote", p.note));
  p.exs.forEach(([ja, vi], j) => {
    const ex = el("button", "n2Ex");
    ex.type = "button";
    ex.title = "Bấm để nghe câu ví dụ";
    ex.append(el("span", "n2Tag", `Ví dụ ${j + 1}`), markedSpan(ja, "n2ExJa"), el("span", "n2ExVi", vi));
    ex.addEventListener("click", () => speak(unbrace(ja), ex));
    card.appendChild(ex);
  });
  if (p.rel) {
    const rel = el("p", "n2Row n2Rel");
    rel.append(el("span", "n2Tag", "Dễ nhầm / liên quan"), jaSpan(p.rel));
    card.appendChild(rel);
  }
  return card;
}

function renderLessonView() {
  const body = refs.listBody;
  body.replaceChildren();
  const lessons = viewLessons();
  lessons.forEach((l, i) => {
    const section = el("section", "lessonBlock");
    const h = el("h3");
    h.append(jaSpan(`${lessonName(l)} · ${l.title}`), el("small", "", `${l.part} · ${l.titleVi}`));
    section.appendChild(h);
    const part = collapsible(`${l.points.length} mẫu ngữ pháp`, lessons.length === 1 || i === 0);
    const grid = el("div", "n2Grid");
    POINTS.filter((p) => p.lesson === l.id).forEach((p) => grid.appendChild(pointCard(p)));
    part.appendChild(grid);
    section.appendChild(part);
    body.appendChild(section);
  });
}

// ---------- Tab: Bài tập ----------

const GAP = "（　）";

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

// ["c", sentence with （　）, [right, ...wrong], Vietnamese]
function choiceItem(item, score) {
  const [, text, options, vi] = item;
  const li = el("li", "drillItem");
  const head = el("div", "drillHead");
  const q = el("span", "jp drillQ");
  const [before, after = ""] = text.split(GAP);
  const slot = el("span", "gap", "　　");
  q.append(...rubyNodes(before), slot, ...rubyNodes(after));
  head.appendChild(q);
  li.appendChild(head);
  const opts = el("div", "drillOpts");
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
        return;
      }
      done = true;
      b.classList.add("optionBtnCorrect");
      slot.replaceChildren(...rubyNodes(opt));
      note.classList.remove("hidden");
      li.classList.add(missed ? "doneLate" : "doneOk");
      score.done += 1;
      if (!missed) score.right += 1;
      score.update();
      speak(text.replace(GAP, opt));
    });
    opts.appendChild(b);
  });
  li.append(opts, note);
  return li;
}

// ["o", before, [chunks in the right order], after, Vietnamese] — the ★ question:
// put the four chunks in order; the chunk in the third slot is the starred one.
function orderItem(item, score) {
  const [, before, chunks, after, vi] = item;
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
  if (chips.every((x, k) => x.i === k)) chips.push(chips.shift());
  const star = Math.min(2, chunks.length - 1);

  const finish = (right) => {
    done = true;
    actions.classList.add("hidden");
    note.classList.remove("hidden");
    line.classList.add(right ? "ok" : "shown");
    li.classList.add(right && !missed ? "doneOk" : "doneLate");
    score.done += 1;
    if (right && !missed) score.right += 1;
    score.update();
    speak(before + chunks.join("") + after);
  };
  const render = () => {
    const slots = chunks.map((_, k) => {
      const x = placed[k];
      const b = el("button", x ? "chunk placed" : "chunk empty");
      b.type = "button";
      if (x) b.append(...rubyNodes(x.c));
      else b.textContent = k === star ? "★" : "＿＿";
      if (k === star) b.classList.add("starSlot");
      b.addEventListener("click", () => {
        if (done || !x) return;
        placed.splice(k, 1);
        line.classList.remove("bad");
        actions.classList.add("hidden");
        render();
      });
      return b;
    });
    line.replaceChildren(...rubyNodes(before), ...slots, ...rubyNodes(after));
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
  [["c", "問題1. Chọn mẫu thích hợp nhất điền vào chỗ trống（　）"], ["o", "問題2. Sắp xếp các cụm thành câu đúng (ô ★ là đáp án trong đề thi)"]].forEach(([kind, title]) => {
    const list = items.filter((it) => it[0] === kind);
    if (!list.length) return;
    part.appendChild(el("h4", "drillTitle", title));
    const ol = el("ol", "drillList");
    ol.start = no + 1;
    list.forEach((it) => ol.appendChild(kind === "o" ? orderItem(it, score) : choiceItem(it, score)));
    no += list.length;
    part.appendChild(ol);
  });
  return part;
}

function renderDrills() {
  refs.drillBody.replaceChildren(...viewLessons().map((l, i) => renderLessonDrills(l, i === 0)));
}

// ---------- Tab: Trắc nghiệm ----------

const chooseQ = { point: null, answered: false, missed: false, streak: 0 };

function nextChooseQuestion() {
  const mode = refs.chooseMode.value;
  refs.chooseOptions.replaceChildren();
  setFeedback(refs.chooseFeedback, "", true);
  const pool = mode === "ex2p" ? state.pool.filter((p) => p.exs.length) : state.pool;
  if (!pool.length) {
    chooseQ.point = null;
    refs.choosePrompt.textContent = "Không có mẫu nào trong phạm vi này.";
    return;
  }
  const point = pickFresh(pool, chooseQ.point);
  const key = mode === "p2m" ? "meaning" : "pattern";
  // Distractors: other points of the pool first, then the whole book; never the same label.
  const seen = new Set([point[key]]);
  const distractors = [];
  for (const source of [shuffle(pool), shuffle(POINTS)]) {
    for (const p of source) {
      if (distractors.length === 3) break;
      if (p === point || seen.has(p[key]) || p.meaning === point.meaning) continue;
      seen.add(p[key]);
      distractors.push(p);
    }
  }
  Object.assign(chooseQ, { point, answered: false, missed: false });
  const pr = refs.choosePrompt;
  pr.className = "choosePrompt";
  pr.replaceChildren();
  refs.chooseHint.textContent = "";
  if (mode === "p2m") {
    pr.classList.add("jp", "bigJa");
    pr.appendChild(jaSpan(point.pattern));
  } else if (mode === "m2p") {
    pr.textContent = point.meaning;
  } else {
    const [ja, vi] = pickRandom(point.exs);
    chooseQ.ex = ja;
    pr.classList.add("gExPrompt");
    pr.appendChild(markedSpan(ja.replace(/\{[^}]*\}/, "{（　　）}"), "n2InputEx"));
    refs.chooseHint.textContent = vi;
  }
  shuffle([point, ...distractors]).forEach((p) => {
    const btn = el("button", "optionBtn");
    btn.type = "button";
    if (key === "meaning") {
      btn.classList.add("meaningOpt");
      btn.textContent = p.meaning;
    } else {
      btn.classList.add("jp", "jaOpt");
      btn.appendChild(jaSpan(p.pattern));
    }
    btn.addEventListener("click", () => answerChoose(btn, p));
    refs.chooseOptions.appendChild(btn);
  });
}

function answerChoose(btn, picked) {
  const point = chooseQ.point;
  if (!point || chooseQ.answered) return;
  if (picked === point) {
    chooseQ.answered = true;
    if (!chooseQ.missed) chooseQ.streak += 1;
    bumpStreak(refs.chooseStreak, refs.chooseStreakCount, chooseQ.streak);
    btn.classList.add("optionBtnCorrect");
    setFeedback(refs.chooseFeedback, ["✓ Đúng: ", jaSpan(point.pattern), ` – ${point.meaning}`], true);
    speak(refs.chooseMode.value === "ex2p" ? unbrace(chooseQ.ex) : point.pattern);
    setTimeout(() => {
      if (chooseQ.point === point) nextChooseQuestion();
    }, 1500);
  } else {
    btn.classList.add("optionBtnWrong");
    btn.disabled = true;
    chooseQ.missed = true;
    chooseQ.streak = 0;
    bumpStreak(refs.chooseStreak, refs.chooseStreakCount, 0);
    setFeedback(refs.chooseFeedback, ["✗ Đó là ", jaSpan(picked.pattern), ` – ${picked.meaning}. Chọn lại nhé.`], false);
  }
}

// ---------- Tab: Flashcard ----------

const flashQ = { point: null, flipped: false };

function nextFlashQuestion() {
  if (!state.pool.length) return;
  const p = pickFresh(state.pool, flashQ.point);
  Object.assign(flashQ, { point: p, flipped: false });
  const front = refs.flashFrontFace;
  front.className = refs.flashFront.value === "pattern" ? "jp flashJa gFlashPattern" : "flashMeaning";
  front.replaceChildren(refs.flashFront.value === "pattern" ? jaSpan(p.pattern) : p.meaning);
  front.classList.remove("hidden");
  const back = refs.flashBackFace;
  back.classList.add("hidden");
  back.replaceChildren(jaSpan(p.pattern, "flashJa gFlashPattern"), el("span", "flashMeaning", p.meaning));
  if (p.conn) back.appendChild(jaSpan(`接続: ${p.conn}`, "n2FlashColl"));
  if (p.exs.length) back.append(markedSpan(p.exs[0][0], "n2FlashEx"), el("span", "n2FlashExVi", p.exs[0][1]));
}

function flipFlash() {
  if (!flashQ.point) return;
  flashQ.flipped = !flashQ.flipped;
  refs.flashFrontFace.classList.toggle("hidden", flashQ.flipped);
  refs.flashBackFace.classList.toggle("hidden", !flashQ.flipped);
  if (flashQ.flipped && flashQ.point.exs.length) speak(unbrace(flashQ.point.exs[0][0]));
}

// ---------- Tabs & wiring ----------

const activeTab = () => document.querySelector(".tab.active")?.dataset.tab;

function renderCurrentTab() {
  const tab = activeTab();
  if (tab === "choose") nextChooseQuestion();
  if (tab === "flash") nextFlashQuestion();
}

function switchTab(name) {
  refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
  renderCurrentTab();
}

function bindEvents() {
  refs.scope.forEach((r) =>
    r.addEventListener("change", () => {
      if (!r.checked) return;
      state.scope = r.value;
      refreshPool();
    })
  );
  refs.lessonSelect.addEventListener("change", () => setLesson(refs.lessonSelect.value));
  refs.lessonPrev.addEventListener("click", () => stepLesson(-1));
  refs.lessonNext.addEventListener("click", () => stepLesson(1));
  const bodyToggle = (id, cls) => {
    const apply = () => document.body.classList.toggle(cls, !$(id).checked);
    $(id).addEventListener("change", apply);
    apply();
  };
  bodyToggle("toggleFurigana", "noFurigana");
  bodyToggle("toggleConn", "hideConn");
  bodyToggle("toggleEx", "hideEx");
  const setMeaning = (on) => {
    $("toggleMeaning").checked = on;
    $("lvMeaning").checked = on;
    document.body.classList.toggle("hideMeaning", !on);
  };
  $("toggleMeaning").addEventListener("change", (e) => setMeaning(e.target.checked));
  $("lvMeaning").addEventListener("change", (e) => setMeaning(e.target.checked));
  refs.tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  $("chooseNextBtn").addEventListener("click", nextChooseQuestion);
  refs.chooseMode.addEventListener("change", nextChooseQuestion);
  $("flashNextBtn").addEventListener("click", nextFlashQuestion);
  refs.flashFront.addEventListener("change", nextFlashQuestion);
  refs.flashCard.addEventListener("click", flipFlash);
  $("flashSpeak").addEventListener("click", () => {
    const p = flashQ.point;
    if (p && p.exs.length) speak(unbrace(p.exs[0][0]), $("flashSpeak"));
  });
}

// ---------- Collapsible options panel ----------

const SIDEBAR_KEY = "n2gSidebarHidden";

function setSidebar(collapsed, remember = true) {
  $("layout").classList.toggle("sideCollapsed", collapsed);
  const btn = $("controlsToggle");
  btn.textContent = collapsed ? "Mở" : "Thu gọn";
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
  // n2g.html?lesson=g3 opens a lesson; without it, reopen the last one.
  const params = new URLSearchParams(location.search);
  const wanted = [params.get("lesson"), loadSaved().lesson].find((id) => id === "all" || gLessonById.has(id));
  state.lesson = wanted || LESSONS[0].id;
  buildLessonSelect();
  bindEvents();
  const tab = params.get("tab");
  if (tab && refs.tabs.some((t) => t.dataset.tab === tab)) {
    refs.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    refs.tabBodies.forEach((b) => b.classList.toggle("active", b.id === `tab-${tab}`));
  }
  refreshPool();
}

init();
