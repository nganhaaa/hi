"use strict";

// Part 1 of the course: pinyin & tones.

const $ = (id) => document.getElementById(id);

// ---------- Syllable pools ----------

// Characters whose reading on their own is ambiguous (polyphones / particles), so
// speech synthesis might not say the tone we expect.
const AMBIGUOUS = new Set([..."的了和得都会觉那哪么吗呢喔勒乐长行还着吧啊地兴系漂喂便为种重只发过要相教"]);

// One-syllable items: { hanzi, pinyin } with a definite tone 1–4.
const SINGLE_SYLLABLES = (() => {
  const map = new Map();
  const add = (hanzi, pinyin) => {
    if (map.has(hanzi) || AMBIGUOUS.has(hanzi) || [...hanzi].length !== 1) return;
    const syl = pinyin.toLowerCase();
    if (syl.includes(" ") || syllableTone(syl) === 5) return;
    map.set(hanzi, { hanzi, pinyin: syl, display: syl, alts: [] });
  };
  PINYIN_TONES.forEach((t) => t.examples.forEach(([h, p]) => add(h, p)));
  [...PINYIN_INITIALS, ...PINYIN_FINALS].forEach(([, cells]) => cells.forEach(([, h, p]) => add(h, p)));
  PINYIN_WHOLE.forEach(([, h, p]) => add(h, p));
  PINYIN_PAIRS.forEach(([a, b]) => [a, b].forEach(([h, p]) => add(h, p)));
  ALL_CHARS.forEach((c) => add(c.char, c.pinyin));
  return [...map.values()];
})();

// Two-syllable words from the vocabulary.
const TWO_SYLLABLES = ALL_WORDS.filter((w) => w.chars.length === 2 && syllablesOf(w.pinyin).length === 2);

function poolFor(mode) {
  return mode === "two" ? TWO_SYLLABLES : SINGLE_SYLLABLES;
}

// ---------- Tab: Thanh điệu ----------

// Pitch contour on the 1–5 scale (5 = highest), drawn as a small SVG.
function contourSvg(contour) {
  const W = 120;
  const H = 90;
  const y = (level) => H - 8 - ((level - 1) / 4) * (H - 16);
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "contour");
  svg.setAttribute("aria-hidden", "true");
  for (let l = 1; l <= 5; l += 1) {
    const line = document.createElementNS(svgNs, "line");
    line.setAttribute("x1", 22);
    line.setAttribute("x2", W - 6);
    line.setAttribute("y1", y(l));
    line.setAttribute("y2", y(l));
    line.setAttribute("class", "grid");
    svg.appendChild(line);
    const t = document.createElementNS(svgNs, "text");
    t.setAttribute("x", 6);
    t.setAttribute("y", y(l) + 4);
    t.textContent = l;
    svg.appendChild(t);
  }
  if (contour) {
    const xs = contour.map((_, i) => 30 + (i / Math.max(1, contour.length - 1)) * (W - 46));
    const pts = contour.map((l, i) => `${xs[i]},${y(l)}`);
    const path = document.createElementNS(svgNs, "path");
    path.setAttribute("d", contour.length === 3 ? `M${pts[0]} Q${xs[1]},${y(0.2)} ${pts[2]}` : `M${pts.join(" L")}`);
    path.setAttribute("class", "curve");
    svg.appendChild(path);
  } else {
    const dot = document.createElementNS(svgNs, "circle");
    dot.setAttribute("cx", W / 2 + 8);
    dot.setAttribute("cy", y(3));
    dot.setAttribute("r", 6);
    dot.setAttribute("class", "dot");
    svg.appendChild(dot);
  }
  return svg;
}

function renderTones() {
  const box = $("toneCards");
  box.replaceChildren(
    ...PINYIN_TONES.map((t) => {
      const card = document.createElement("article");
      card.className = "toneCard";
      const head = document.createElement("div");
      head.className = "toneHead";
      const mark = document.createElement("span");
      mark.className = "toneMark";
      mark.textContent = t.mark;
      const title = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = t.name;
      const vi = document.createElement("small");
      vi.textContent = t.vi;
      title.append(name, vi);
      head.append(mark, title);
      const desc = document.createElement("p");
      desc.textContent = t.desc;
      const ex = document.createElement("div");
      ex.className = "toneExamples";
      t.examples.forEach(([h, p]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ghost";
        b.append(hanziSpan(h), ` ${p}`);
        b.addEventListener("click", () => speak(h, b));
        ex.appendChild(b);
      });
      card.append(head, contourSvg(t.contour), desc, ex);
      return card;
    })
  );
}

// ---------- Tab: Bảng âm ----------

function makePinyinCell(label, hanzi, example, tip) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pyCell";
  btn.title = `${hanzi} ${example}${tip ? ` – ${tip}` : ""}`;
  const big = document.createElement("span");
  big.className = "pyLabel";
  big.textContent = label;
  const ex = document.createElement("span");
  ex.className = "pyExample";
  ex.append(hanziSpan(hanzi), ` ${example}`);
  btn.append(big, ex);
  if (tip) {
    const t = document.createElement("span");
    t.className = "pyTip";
    t.textContent = tip;
    btn.appendChild(t);
  }
  btn.addEventListener("click", () => speak(hanzi, btn));
  return btn;
}

function makeChartSection(title, note, groups) {
  const section = document.createElement("section");
  section.className = "chartSection";
  const h = document.createElement("h3");
  h.textContent = title;
  section.appendChild(h);
  if (note) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = note;
    section.appendChild(p);
  }
  groups.forEach(([name, cells]) => {
    if (name) {
      const sub = document.createElement("p");
      sub.className = "pyGroup";
      sub.textContent = name;
      section.appendChild(sub);
    }
    const grid = document.createElement("div");
    grid.className = "pyGrid";
    cells.forEach((c) => grid.appendChild(makePinyinCell(...c)));
    section.appendChild(grid);
  });
  return section;
}

function renderChart() {
  $("chartBody").replaceChildren(
    makeChartSection("Thanh mẫu – phụ âm đầu (声母)", "21 thanh mẫu. Chú ý các cặp bật hơi / không bật hơi: b–p, d–t, g–k, j–q, zh–ch, z–c.", PINYIN_INITIALS),
    makeChartSection("Vận mẫu – vần (韵母)", "Dòng nhỏ là cách đọc gần đúng theo tiếng Việt.", PINYIN_FINALS),
    makeChartSection("Âm tiết đọc nguyên khối (整体认读音节)", "Đọc luôn cả âm tiết, không ghép thanh mẫu + vận mẫu.", [["", PINYIN_WHOLE.map(([l, h, p]) => [l, h, p, ""])]])
  );
}

// ---------- Tab: Nghe thanh ----------

const TONE_BUTTONS = [
  [1, "ā", "Thanh 1"],
  [2, "á", "Thanh 2"],
  [3, "ǎ", "Thanh 3"],
  [4, "à", "Thanh 4"],
  [5, "a", "Thanh nhẹ"]
];

const toneQ = { item: null, answers: [], picks: [], active: 0, checked: false, streak: 0 };

function renderToneQuiz() {
  const item = toneQ.item;
  $("tqWord").textContent = !item ? "—" : $("tqShowHanzi").checked || toneQ.checked ? item.hanzi : "？";
  const box = $("tqSyllables");
  box.replaceChildren();
  if (!item) return;
  const allowNeutral = $("tqMode").value === "two";
  syllablesOf(item.pinyin).forEach((syl, i) => {
    const col = document.createElement("div");
    col.className = "toneCol";
    if (i === toneQ.active && !toneQ.checked) col.classList.add("active");
    const label = document.createElement("div");
    label.className = "toneSyl";
    const pick = toneQ.picks[i];
    label.textContent = toneQ.checked ? syl.toLowerCase() : pick ? markSyllable(stripTones(syl), pick) : stripTones(syl).toLowerCase();
    if (toneQ.checked) label.classList.add(pick === toneQ.answers[i] ? "ok" : "bad");
    const btns = document.createElement("div");
    btns.className = "toneBtns";
    TONE_BUTTONS.filter(([t]) => allowNeutral || t !== 5).forEach(([tone, glyph, title]) => {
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
    col.append(label, btns);
    col.addEventListener("click", (e) => {
      if (toneQ.checked || e.target.closest(".toneBtn")) return;
      toneQ.active = i;
      renderToneQuiz();
    });
    box.appendChild(col);
  });
}

function pickTone(i, tone) {
  if (toneQ.checked || !toneQ.item) return;
  toneQ.picks[i] = tone;
  const next = toneQ.picks.findIndex((p, j) => j > i && !p);
  const firstEmpty = toneQ.picks.findIndex((p) => !p);
  toneQ.active = next >= 0 ? next : firstEmpty >= 0 ? firstEmpty : i;
  renderToneQuiz();
  // One syllable: answer immediately.
  if (toneQ.answers.length === 1) checkToneQuiz();
}

function nextToneQuiz() {
  setFeedback($("tqFeedback"), "", true);
  const item = pickFresh(poolFor($("tqMode").value), toneQ.item);
  const answers = syllablesOf(item.pinyin).map(syllableTone);
  Object.assign(toneQ, { item, answers, picks: answers.map(() => 0), active: 0, checked: false });
  $("tqCheck").textContent = "Kiểm tra";
  renderToneQuiz();
  speak(item.hanzi, $("tqPlay"));
}

function checkToneQuiz() {
  const item = toneQ.item;
  if (!item) return;
  if (toneQ.checked) return nextToneQuiz();
  if (toneQ.picks.some((p) => !p)) {
    setFeedback($("tqFeedback"), "Hãy chọn thanh cho tất cả âm tiết.", false);
    return;
  }
  toneQ.checked = true;
  const ok = toneQ.picks.every((p, i) => p === toneQ.answers[i]);
  toneQ.streak = ok ? toneQ.streak + 1 : 0;
  bumpStreak($("tqStreak"), $("tqStreakCount"), toneQ.streak);
  $("tqCheck").textContent = "Tiếp theo";
  renderToneQuiz();
  const third = toneQ.answers.some((t, i) => t === 3 && toneQ.answers[i + 1] === 3);
  const note = third ? " (Hai thanh 3 liền nhau: thanh 3 đầu đọc thành thanh 2.)" : "";
  setFeedback($("tqFeedback"), [ok ? "✓ Chính xác: " : "✗ Chưa đúng: ", hanziSpan(item.hanzi), ` ${item.display}${item.meaning ? ` – ${item.meaning}` : ""}${note}`], ok);
  $("tqCheck").focus();
}

// ---------- Tab: Phân biệt âm ----------

const pairQ = { pair: null, answer: null, answered: false, streak: 0 };

function nextPair() {
  setFeedback($("pairFeedback"), "", true);
  const pair = pickFresh(PINYIN_PAIRS, pairQ.pair);
  const answer = Math.random() < 0.5 ? 0 : 1;
  Object.assign(pairQ, { pair, answer, answered: false });
  $("pairWhat").textContent = `Phân biệt: ${pair[2]}`;
  const box = $("pairOptions");
  box.replaceChildren(
    ...[0, 1].map((i) => {
      const [h, p] = pair[i];
      const b = document.createElement("button");
      b.type = "button";
      b.className = "optionBtn pairOpt";
      const big = document.createElement("span");
      big.className = "pairPy";
      big.textContent = p;
      b.append(big, hanziSpan(h));
      b.addEventListener("click", () => answerPair(i, b));
      return b;
    })
  );
  speak(pair[answer][0], $("pairPlay"));
}

function answerPair(i, btn) {
  if (!pairQ.pair || pairQ.answered) return;
  pairQ.answered = true;
  const ok = i === pairQ.answer;
  pairQ.streak = ok ? pairQ.streak + 1 : 0;
  bumpStreak($("pairStreak"), $("pairStreakCount"), pairQ.streak);
  const buttons = [...$("pairOptions").children];
  buttons[pairQ.answer].classList.add("optionBtnCorrect");
  if (!ok) btn.classList.add("optionBtnWrong");
  const [h, p] = pairQ.pair[pairQ.answer];
  setFeedback($("pairFeedback"), [ok ? "✓ Đúng: " : "✗ Âm vừa đọc là ", hanziSpan(h), ` ${p}`], ok);
  setTimeout(() => {
    if (pairQ.answered && $("pairOptions").contains(btn)) nextPair();
  }, ok ? 1100 : 2200);
}

// ---------- Tab: Nghe & gõ ----------

const dictQ = { item: null, revealed: false, streak: 0 };

function nextDictation() {
  const item = pickFresh(poolFor($("dictMode").value), dictQ.item);
  Object.assign(dictQ, { item, revealed: false });
  $("dictAnswer").value = "";
  $("dictPreview").textContent = "";
  setFeedback($("dictFeedback"), "", true);
  speak(item.hanzi, $("dictPlay"));
  $("dictAnswer").focus();
}

function submitDictation(e) {
  e.preventDefault();
  const item = dictQ.item;
  if (!item || !$("dictAnswer").value.trim()) return;
  const result = checkPinyin(item, $("dictAnswer").value, $("dictStrict").checked);
  if (result === "ok") {
    if (!dictQ.revealed) dictQ.streak += 1;
    bumpStreak($("dictStreak"), $("dictStreakCount"), dictQ.streak);
    nextDictation();
    setFeedback($("dictFeedback"), ["✓ Đúng: ", hanziSpan(item.hanzi), ` ${item.display}${item.meaning ? ` – ${item.meaning}` : ""}`], true);
    return;
  }
  dictQ.streak = 0;
  bumpStreak($("dictStreak"), $("dictStreakCount"), 0);
  setFeedback($("dictFeedback"), result === "tone" ? "Đúng chữ cái nhưng sai thanh điệu. Nghe lại nhé." : "Chưa đúng. Nghe lại hoặc bấm Ra đáp án.", false);
  $("dictAnswer").select();
}

function revealDictation() {
  const item = dictQ.item;
  if (!item) return;
  dictQ.revealed = true;
  dictQ.streak = 0;
  bumpStreak($("dictStreak"), $("dictStreakCount"), 0);
  setFeedback($("dictFeedback"), ["Đáp án: ", hanziSpan(item.hanzi), ` ${item.display}${item.meaning ? ` – ${item.meaning}` : ""}`], true);
  $("dictAnswer").value = item.display;
  $("dictAnswer").select();
}

// ---------- Wiring ----------

const activeTab = () => document.querySelector(".tab.active")?.dataset.tab;

function switchTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".tabBody").forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
  if (name === "listen" && !toneQ.item) nextToneQuiz();
  if (name === "pairs" && !pairQ.pair) nextPair();
  if (name === "dictation" && !dictQ.item) nextDictation();
}

function init() {
  renderTones();
  renderChart();
  if (!canSpeak) $("speechWarning").classList.remove("hidden");

  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));

  $("tqNext").addEventListener("click", nextToneQuiz);
  $("tqMode").addEventListener("change", nextToneQuiz);
  $("tqPlay").addEventListener("click", () => toneQ.item && speak(toneQ.item.hanzi, $("tqPlay")));
  $("tqCheck").addEventListener("click", checkToneQuiz);
  $("tqShowHanzi").addEventListener("change", renderToneQuiz);

  $("pairNext").addEventListener("click", nextPair);
  $("pairPlay").addEventListener("click", () => pairQ.pair && speak(pairQ.pair[pairQ.answer][0], $("pairPlay")));

  $("dictForm").addEventListener("submit", submitDictation);
  $("dictNext").addEventListener("click", nextDictation);
  $("dictMode").addEventListener("change", nextDictation);
  $("dictReveal").addEventListener("click", revealDictation);
  $("dictPlay").addEventListener("click", () => dictQ.item && speak(dictQ.item.hanzi, $("dictPlay")));
  $("dictAnswer").addEventListener("input", () => {
    const v = $("dictAnswer").value;
    const converted = numbersToMarks(v.replace(/v/gi, "ü"));
    $("dictPreview").textContent = /[0-5]|v/i.test(v) && converted !== v ? `→ ${converted}` : "";
  });

  document.addEventListener("keydown", (e) => {
    if (activeTab() !== "listen" || !toneQ.item) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    if (/^[1-5]$/.test(e.key) && !toneQ.checked) {
      if (e.key === "5" && $("tqMode").value !== "two") return;
      e.preventDefault();
      pickTone(toneQ.active, Number(e.key));
    } else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault();
      checkToneQuiz();
    } else if (e.key === " ") {
      e.preventDefault();
      speak(toneQ.item.hanzi, $("tqPlay"));
    }
  });
}

init();
