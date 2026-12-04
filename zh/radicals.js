"use strict";

// Part 2 of the course: radicals (部首).

const $ = (id) => document.getElementById(id);

const QUIZ_RADICALS = RADICALS.filter((r) => r.quiz);
// Quiz radicals win when two radicals share a written form (e.g. 阝 left / right).
const radicalByForm = new Map();
[...QUIZ_RADICALS, ...RADICALS].forEach((r) => r.forms.forEach((f) => radicalByForm.has(f) || radicalByForm.set(f, r)));
const COMMON = RADICALS.filter((r) => r.common);
const poolOf = (select) => (select.value === "all" ? RADICALS : COMMON);

// Pinyin + meaning for every example / quiz character.
const CHAR_INFO = (() => {
  const map = new Map();
  ALL_CHARS.forEach((c) => map.set(c.char, { py: c.pinyin, mean: c.word.chars.length === 1 ? c.word.meaning : `trong ${c.word.hanzi} (${c.word.meaning})` }));
  RADICALS.forEach((r) => r.examples.forEach(([h, py, mean]) => map.has(h) || map.set(h, { py, mean })));
  return map;
})();

const radicalTitle = (r) => `Bộ ${r.hv} (${r.mean})`;

// ---------- Tab: Danh sách ----------

let selected = null;

function renderDetail(r) {
  const box = $("radDetail");
  box.replaceChildren();
  if (!r) {
    box.textContent = "Chọn một bộ thủ bên dưới để xem chi tiết.";
    box.classList.add("empty");
    return;
  }
  box.classList.remove("empty");
  const big = document.createElement("button");
  big.type = "button";
  big.className = "radBig hz";
  big.title = "Nghe";
  big.textContent = r.forms[0];
  big.addEventListener("click", () => speak(r.forms[r.forms.length - 1], big));

  const info = document.createElement("div");
  info.className = "radInfo";
  const h = document.createElement("h3");
  h.textContent = `Bộ ${r.hv} – ${r.mean}`;
  const meta = document.createElement("p");
  meta.textContent = `Bộ số ${r.no}/214 · ${r.py} · ${r.strokes} nét${r.name ? ` · tên gọi: ${r.name}` : ""}${r.common ? " · thường gặp" : ""}`;
  info.append(h, meta);
  if (r.forms.length > 1) {
    const forms = document.createElement("p");
    forms.append("Các dạng: ");
    r.forms.forEach((f, i) => {
      const s = hanziSpan(f);
      s.classList.add("radForm");
      forms.append(s);
      if (i < r.forms.length - 1) forms.append(" · ");
    });
    info.appendChild(forms);
  }
  const ex = document.createElement("div");
  ex.className = "radExamples";
  r.examples.forEach(([ch, py, mean]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "radExample";
    const c = hanziSpan(ch);
    const p = document.createElement("span");
    p.className = "py";
    p.textContent = py;
    const m = document.createElement("span");
    m.className = "mean";
    m.textContent = mean;
    b.append(c, p, m);
    b.addEventListener("click", () => speak(ch, b));
    ex.appendChild(b);
  });
  info.appendChild(ex);
  box.append(big, info);
}

const fold = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

function filteredRadicals() {
  const q = fold($("radSearch").value.trim());
  const strokes = $("radStrokes").value;
  const onlyCommon = $("radCommon").checked;
  return RADICALS.filter((r) => {
    if (onlyCommon && !r.common) return false;
    if (strokes && (strokes === "10+" ? r.strokes < 10 : r.strokes !== Number(strokes))) return false;
    if (!q) return true;
    if (String(r.no) === q) return true;
    if (r.forms.some((f) => q.includes(f))) return true;
    return [r.hv, r.mean, r.name, stripTones(r.py)].some((t) => fold(t).includes(q));
  });
}

function renderList() {
  const grid = $("radGrid");
  const list = filteredRadicals();
  $("radCount").textContent = `${list.length} / ${RADICALS.length} bộ`;
  grid.replaceChildren(
    ...list.map((r) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "radCell";
      if (r.common) b.classList.add("common");
      if (selected === r) b.classList.add("active");
      const no = document.createElement("span");
      no.className = "radNo";
      no.textContent = r.no;
      b.appendChild(no);
      const f = hanziSpan(r.forms.join(" "));
      f.classList.add("radGlyph");
      const n = document.createElement("span");
      n.className = "radName";
      n.textContent = r.hv;
      const m = document.createElement("span");
      m.className = "radMean";
      m.textContent = r.mean;
      b.append(f, n, m);
      b.addEventListener("click", () => {
        selected = r;
        renderDetail(r);
        renderList();
        $("radDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      return b;
    })
  );
}

// ---------- Tab: Nghĩa bộ thủ ----------

const meanQ = { r: null, answered: false, streak: 0 };

function nextMeaning() {
  setFeedback($("meanFeedback"), "", true);
  const reverse = $("meanMode").value === "reverse";
  const pool = poolOf($("meanPool"));
  const r = pickFresh(pool, meanQ.r);
  Object.assign(meanQ, { r, answered: false });
  const others = shuffle(pool.filter((x) => x !== r && x.mean !== r.mean)).slice(0, 3);
  const prompt = $("meanPrompt");
  prompt.className = reverse ? "choosePrompt" : "choosePrompt hz bigHz";
  prompt.textContent = reverse ? `${r.mean} (bộ ${r.hv})` : r.forms.join("  ");
  $("meanOptions").replaceChildren(
    ...shuffle([r, ...others]).map((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = reverse ? "optionBtn hz" : "optionBtn meaningOpt";
      b.textContent = reverse ? opt.forms[0] : opt.mean;
      b.addEventListener("click", () => answerMeaning(opt, b));
      return b;
    })
  );
}

function answerMeaning(opt, btn) {
  const r = meanQ.r;
  if (!r || meanQ.answered) return;
  if (opt === r) {
    meanQ.answered = true;
    meanQ.streak += 1;
    btn.classList.add("optionBtnCorrect");
    setFeedback($("meanFeedback"), [`✓ Đúng: `, hanziSpan(r.forms.join(" ")), ` ${radicalTitle(r)} · ví dụ: `, hanziSpan(r.examples.map((e) => e[0]).join(" "))], true);
    setTimeout(() => meanQ.r === r && nextMeaning(), 1500);
  } else {
    meanQ.streak = 0;
    btn.classList.add("optionBtnWrong");
    btn.disabled = true;
    setFeedback($("meanFeedback"), ["✗ Đó là ", hanziSpan(opt.forms[0]), ` ${radicalTitle(opt)}. Chọn lại nhé.`], false);
  }
  bumpStreak($("meanStreak"), $("meanStreakCount"), meanQ.streak);
}

// ---------- Tab: Tìm bộ thủ ----------

const QUIZ_CHARS = Object.keys(RADICAL_QUIZ_CHARS);
const findQ = { ch: null, answered: false, streak: 0 };

function nextFind() {
  setFeedback($("findFeedback"), "", true);
  const ch = pickFresh(QUIZ_CHARS, findQ.ch);
  Object.assign(findQ, { ch, answered: false });
  const parts = RADICAL_QUIZ_CHARS[ch];
  const main = radicalByForm.get(parts[0]);
  const present = new Set(parts.map((f) => radicalByForm.get(f)));
  const distractors = shuffle(QUIZ_RADICALS.filter((r) => !present.has(r))).slice(0, 3);
  $("findChar").textContent = ch;
  const info = CHAR_INFO.get(ch);
  $("findInfo").textContent = info && $("findShowInfo").checked ? `${info.py} – ${info.mean}` : "";
  $("findOptions").replaceChildren(
    ...shuffle([main, ...distractors]).map((r) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "optionBtn radOpt";
      const form = r === main ? parts[0] : r.forms[0];
      const g = hanziSpan(form);
      const t = document.createElement("small");
      t.textContent = `${r.hv} · ${r.mean}`;
      b.append(g, t);
      b.addEventListener("click", () => answerFind(r, main, b));
      return b;
    })
  );
}

function answerFind(r, main, btn) {
  if (!findQ.ch || findQ.answered) return;
  const ch = findQ.ch;
  const info = CHAR_INFO.get(ch);
  const extra = RADICAL_QUIZ_CHARS[ch].slice(1);
  const extraText = extra.length ? ` Chữ này còn chứa: ${extra.join(", ")}.` : "";
  if (r === main) {
    findQ.answered = true;
    findQ.streak += 1;
    btn.classList.add("optionBtnCorrect");
    $("findInfo").textContent = info ? `${info.py} – ${info.mean}` : "";
    setFeedback($("findFeedback"), ["✓ Đúng: ", hanziSpan(ch), ` có ${radicalTitle(main)}.${extraText}`], true);
    speak(ch);
    setTimeout(() => findQ.ch === ch && nextFind(), 1800);
  } else {
    findQ.streak = 0;
    btn.classList.add("optionBtnWrong");
    btn.disabled = true;
    setFeedback($("findFeedback"), ["✗ Chữ ", hanziSpan(ch), ` không có bộ ${r.hv}. Thử lại nhé.`], false);
  }
  bumpStreak($("findStreak"), $("findStreakCount"), findQ.streak);
}

// ---------- Tab: Flashcard ----------

const flash = { r: null, flipped: false };

function nextFlash() {
  const r = pickFresh(poolOf($("flashPool")), flash.r);
  Object.assign(flash, { r, flipped: false });
  $("radFlashFront").textContent = r.forms.join("  ");
  const back = $("radFlashBack");
  back.replaceChildren();
  const name = document.createElement("span");
  name.className = "flashMeaning";
  name.textContent = `Bộ ${r.hv} – ${r.mean}`;
  const meta = document.createElement("span");
  meta.className = "flashHv";
  meta.textContent = `Bộ số ${r.no} · ${r.py} · ${r.strokes} nét${r.name ? ` · ${r.name}` : ""}`;
  const ex = hanziSpan(r.examples.map((e) => e[0]).join(" "));
  ex.classList.add("radFlashEx");
  back.append(name, meta, ex);
  $("radFlashFront").classList.remove("hidden");
  back.classList.add("hidden");
}

function flipFlash() {
  flash.flipped = !flash.flipped;
  $("radFlashFront").classList.toggle("hidden", flash.flipped);
  $("radFlashBack").classList.toggle("hidden", !flash.flipped);
}

// ---------- Wiring ----------

function switchTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".tabBody").forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
  if (name === "meaning" && !meanQ.r) nextMeaning();
  if (name === "find" && !findQ.ch) nextFind();
  if (name === "flash" && !flash.r) nextFlash();
}

function init() {
  renderList();
  renderDetail(null);
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  $("meanNext").addEventListener("click", nextMeaning);
  $("meanMode").addEventListener("change", nextMeaning);
  $("meanPool").addEventListener("change", nextMeaning);
  $("flashPool").addEventListener("change", nextFlash);
  ["radSearch", "radStrokes", "radCommon"].forEach((id) => $(id).addEventListener("input", renderList));
  const strokeSel = $("radStrokes");
  [...new Set(RADICALS.map((r) => r.strokes))].filter((n) => n < 10).sort((a, b) => a - b)
    .forEach((n) => strokeSel.add(new Option(`${n} nét`, n)));
  strokeSel.add(new Option("10 nét trở lên", "10+"));
  $("findNext").addEventListener("click", nextFind);
  $("findShowInfo").addEventListener("change", () => {
    const info = CHAR_INFO.get(findQ.ch);
    $("findInfo").textContent = info && ($("findShowInfo").checked || findQ.answered) ? `${info.py} – ${info.mean}` : "";
  });
  $("findChar").addEventListener("click", () => findQ.ch && speak(findQ.ch, $("findChar")));
  $("radFlashNext").addEventListener("click", nextFlash);
  $("radFlashCard").addEventListener("click", flipFlash);
}

init();
