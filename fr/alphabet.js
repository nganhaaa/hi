"use strict";

// Phần 1: bảng chữ cái, dấu, nghe tên chữ, nghe đánh vần, chọn chữ đúng dấu.

// Văn bản gửi cho TTS để đọc tên chữ (Q đọc "cu" /ky/ cho chắc).
const letterSay = (row) => (row[0] === "Q" ? "cu" : row[1]);
const letterByChar = new Map(FR_ALPHABET.map((row) => [row[0], row]));

// ---------- Tab: Bảng chữ cái ----------

function renderAlphabet() {
  $("letterGrid").replaceChildren(
    ...FR_ALPHABET.map((row) => {
      const [ch, name, ipa, vi, word, meaning, tip] = row;
      const cell = el("div", "letterCell");
      const main = el("button", "letterMain");
      main.type = "button";
      main.title = `Nghe tên chữ ${ch}`;
      main.append(el("span", "letterBig", `${ch}${ch.toLowerCase()}`), el("span", "letterName", name), ipaSpan(ipa), el("span", "letterVi", `đọc: ${vi}`));
      main.addEventListener("click", () => speak(letterSay(row), main));
      const ex = el("button", "letterEx");
      ex.type = "button";
      ex.title = `Nghe từ ${word}`;
      ex.append(el("b", "", word), ` – ${meaning}`);
      ex.addEventListener("click", () => speak(word, ex));
      cell.append(main, ex);
      if (tip) {
        cell.classList.add("hasTip");
        cell.appendChild(el("span", "letterTip", tip));
      }
      return cell;
    })
  );
}

// ---------- Tab: Dấu & chữ ghép ----------

function exampleButtons(examples) {
  const box = el("div", "exButtons");
  examples.forEach(([word, meaning]) => {
    const b = el("button", "ghost exBtn");
    b.type = "button";
    b.append(el("b", "", word), el("small", "", meaning));
    b.addEventListener("click", () => speak(word, b));
    box.appendChild(b);
  });
  return box;
}

function renderAccents() {
  $("accentCards").replaceChildren(
    ...FR_ACCENTS.map((a) => {
      const card = el("article", "accentCard");
      const head = el("div", "accentHead");
      head.append(el("span", "accentMark", a.mark));
      const title = el("div");
      title.append(el("strong", "", a.name), el("small", "", `${a.vi} · ${a.letters}`));
      head.appendChild(title);
      card.append(head, el("p", "", a.rule), exampleButtons(a.examples));
      return card;
    })
  );
  $("ligatureBox").replaceChildren(
    ...FR_LIGATURES.map(([mark, name, rule, examples]) => {
      const card = el("article", "accentCard");
      const head = el("div", "accentHead");
      head.append(el("span", "accentMark", mark));
      const title = el("div");
      title.append(el("strong", "", name));
      head.appendChild(title);
      card.append(head, el("p", "", rule), exampleButtons(examples));
      return card;
    })
  );
  $("accentPairs").replaceChildren(
    ...ACCENT_PAIRS.map(([a, am, b, bm]) => {
      const row = el("div", "pairRow");
      [[a, am], [b, bm]].forEach(([w, m], i) => {
        const btn = el("button", "ghost pairBtn");
        btn.type = "button";
        btn.append(el("b", "", w), el("small", "", m));
        btn.addEventListener("click", () => speak(w, btn));
        row.appendChild(btn);
        if (!i) row.appendChild(el("span", "pairVs", "≠"));
      });
      return row;
    })
  );
}

// ---------- Tab: Nghe tên chữ ----------

const listenQ = { row: null, streak: 0, done: false };

function letterDistractors(ch) {
  const near = new Set();
  LETTER_CONFUSE.filter((g) => g.includes(ch)).forEach((g) => [...g].forEach((c) => c !== ch && near.add(c)));
  const picks = shuffle([...near]).slice(0, 3);
  const rest = shuffle(FR_ALPHABET.map((r) => r[0]).filter((c) => c !== ch && !picks.includes(c)));
  return [...picks, ...rest].slice(0, 3);
}

function nextListen() {
  setFeedback($("lqFeedback"), "", true);
  const row = pickFresh(FR_ALPHABET, listenQ.row);
  Object.assign(listenQ, { row, done: false });
  const letters = shuffle([row[0], ...letterDistractors(row[0])]);
  renderOptions(
    $("lqOptions"),
    letters.map((c) => ({ label: `${c} ${c.toLowerCase()}`, correct: c === row[0] })),
    (ok) => {
      listenQ.done = true;
      listenQ.streak = ok ? listenQ.streak + 1 : 0;
      bumpStreak($("lqStreak"), $("lqStreakCount"), listenQ.streak);
      const [ch, name, ipa, vi] = row;
      setFeedback($("lqFeedback"), [`${ok ? "✓ Đúng" : "Đáp án"}: ${ch} đọc là "${name}" `, ipaSpan(ipa), ` (gần như "${vi}")`], ok);
      setTimeout(() => listenQ.row === row && listenQ.done && activeTab() === "listen" && nextListen(), ok ? 1400 : 2600);
    },
    "letterOpt"
  );
  speak(letterSay(row), $("lqPlay"));
}

// ---------- Tab: Nghe đánh vần ----------

const SPELL_POOL = (() => {
  const words = new Map();
  FR_WORD_GROUPS.forEach(([, list]) => list.forEach(([w, , m]) => /^[a-zàâçéèêëîïôûùü]{3,9}$/.test(w) && words.set(w, m)));
  FR_ACCENT_WORDS.forEach(([w, m]) => /^[a-zàâçéèêëîïôûùü]{3,9}$/.test(w) && !words.has(w) && words.set(w, m));
  return [...words].map(([word, meaning]) => ({ word, meaning }));
})();

// "belle" → ["B", "E", "deux L", "E"] (tên để đọc) và "B – E – deux L – E" (để hiện).
function spellParts(word) {
  const chars = [...word];
  const parts = [];
  for (let i = 0; i < chars.length; i += 1) {
    const c = chars[i];
    const name = ACCENT_SPELL[c] ? ACCENT_SPELL[c] : c.toUpperCase();
    if (chars[i + 1] === c) {
      parts.push(`deux ${name}`);
      i += 1;
    } else parts.push(name);
  }
  return parts;
}

// Tên chữ để TTS đọc: thay chữ cái đơn bằng tên chữ (tránh TTS đọc như một từ).
function spellSpeech(word) {
  return spellParts(word)
    .map((p) => p.replace(/\b([A-Z])\b/g, (_, ch) => letterSay(letterByChar.get(ch))))
    .join(", ");
}

const spellQ = { item: null, revealed: false, streak: 0 };

function playSpelling() {
  if (spellQ.item) speak(spellSpeech(spellQ.item.word), $("spPlay"), $("spSlow").checked ? 0.6 : 0.85);
}

function nextSpell() {
  const item = pickFresh(SPELL_POOL, spellQ.item);
  Object.assign(spellQ, { item, revealed: false });
  $("spAnswer").value = "";
  $("spHint").textContent = `${[...item.word].length} chữ cái · nghĩa: ${item.meaning}`;
  setFeedback($("spFeedback"), "", true);
  playSpelling();
  $("spAnswer").focus();
}

function submitSpell(e) {
  e.preventDefault();
  const item = spellQ.item;
  if (!item || !$("spAnswer").value.trim()) return;
  const result = checkFrench(item.word, $("spAnswer").value, true);
  if (result === "ok") {
    if (!spellQ.revealed) spellQ.streak += 1;
    bumpStreak($("spStreak"), $("spStreakCount"), spellQ.streak);
    speak(item.word);
    const shown = item;
    setTimeout(() => spellQ.item === shown && activeTab() === "spell" && nextSpell(), 1600);
    setFeedback($("spFeedback"), [`✓ Đúng: `, el("b", "", item.word), ` – ${item.meaning}`], true);
    return;
  }
  spellQ.streak = 0;
  bumpStreak($("spStreak"), $("spStreakCount"), 0);
  setFeedback($("spFeedback"), result === "accent" ? "Đúng chữ cái nhưng sai dấu. Nghe kỹ tên dấu (accent aigu, grave…)." : "Chưa đúng. Nghe lại hoặc bấm Ra đáp án.", false);
  $("spAnswer").select();
}

function revealSpell() {
  const item = spellQ.item;
  if (!item) return;
  spellQ.revealed = true;
  spellQ.streak = 0;
  bumpStreak($("spStreak"), $("spStreakCount"), 0);
  setFeedback($("spFeedback"), ["Đáp án: ", el("b", "", item.word), ` = ${spellParts(item.word).join(" – ")}`], true);
  $("spAnswer").value = item.word;
  $("spAnswer").select();
}

// ---------- Tab: Chọn chữ đúng dấu ----------

const ORTHO_POOL = (() => {
  const words = new Map();
  FR_ACCENT_WORDS.forEach(([w, m]) => words.set(w, m));
  FR_WORD_GROUPS.forEach(([, list]) => list.forEach(([w, , m]) => /^[a-zA-Zàâçéèêëîïôûùüœ]+$/.test(w) && foldAccents(w) !== w.replace(/œ/g, "oe") && !words.has(w) && words.set(w, m)));
  return [...words].map(([word, meaning]) => ({ word, meaning }));
})();
const KNOWN_WORDS = new Set([...ORTHO_POOL.map((x) => x.word), ...FR_WORD_GROUPS.flatMap(([, l]) => l.map((w) => w[0])), ...ACCENT_PAIRS.flatMap((p) => [p[0], p[2]])]);

const VARIANTS = { e: "eéèêë", a: "aàâ", i: "iîï", o: "oô", u: "uùûü", c: "cç" };

// Các cách viết sai dấu của một từ (không trùng từ thật nào đã biết).
function accentVariants(word, count = 3) {
  const chars = [...word];
  const spots = [];
  chars.forEach((ch, i) => {
    const base = foldAccents(ch);
    if (!VARIANTS[base]) return;
    const accented = ch !== base;
    // Thêm dấu vào chữ không dấu: chỉ e/a/o không đứng cuối, c trước a/o/u.
    const addable = !accented && ((/[eao]/.test(base) && i < chars.length - 1) || (base === "c" && /[aou]/.test(chars[i + 1] || "")));
    if (accented || addable) spots.push({ i, base, weight: accented ? 3 : 1 });
  });
  const weighted = spots.flatMap((s) => Array(s.weight).fill(s));
  const out = new Set();
  for (let tries = 0; tries < 80 && out.size < count && weighted.length; tries += 1) {
    const copy = [...chars];
    const n = spots.length > 1 && Math.random() < 0.35 ? 2 : 1;
    for (let k = 0; k < n; k += 1) {
      const s = pickRandom(weighted);
      const choices = [...VARIANTS[s.base]].filter((v) => v !== copy[s.i]);
      copy[s.i] = pickRandom(choices);
    }
    const v = copy.join("");
    if (v !== word && !KNOWN_WORDS.has(v)) out.add(v);
  }
  return [...out];
}

const orthoQ = { item: null, streak: 0, done: false };

function nextOrtho() {
  setFeedback($("orFeedback"), "", true);
  let item;
  let wrong = [];
  for (let k = 0; k < 10 && wrong.length < 2; k += 1) {
    item = pickFresh(ORTHO_POOL, orthoQ.item);
    wrong = accentVariants(item.word);
  }
  Object.assign(orthoQ, { item, done: false });
  $("orMeaning").textContent = item.meaning;
  renderOptions(
    $("orOptions"),
    shuffle([item.word, ...wrong]).map((w) => ({ label: w, correct: w === item.word })),
    (ok) => {
      orthoQ.done = true;
      orthoQ.streak = ok ? orthoQ.streak + 1 : 0;
      bumpStreak($("orStreak"), $("orStreakCount"), orthoQ.streak);
      setFeedback($("orFeedback"), [`${ok ? "✓ Đúng" : "Đáp án"}: `, el("b", "", item.word), ` – ${item.meaning}`], ok);
      speak(item.word);
      setTimeout(() => orthoQ.item === item && orthoQ.done && activeTab() === "ortho" && nextOrtho(), ok ? 1500 : 2800);
    },
    "wordOpt"
  );
  speak(item.word, $("orPlay"));
}

// ---------- Wiring ----------

function init() {
  renderAlphabet();
  renderAccents();
  showSpeechWarning();
  accentKeyboard($("spKeys"), $("spAnswer"));

  bindTabs((name) => {
    if (name === "listen" && !listenQ.row) nextListen();
    if (name === "spell" && !spellQ.item) nextSpell();
    if (name === "ortho" && !orthoQ.item) nextOrtho();
  });

  $("lqNext").addEventListener("click", nextListen);
  $("lqPlay").addEventListener("click", () => listenQ.row && speak(letterSay(listenQ.row), $("lqPlay")));
  $("spNext").addEventListener("click", nextSpell);
  $("spPlay").addEventListener("click", playSpelling);
  $("spForm").addEventListener("submit", submitSpell);
  $("spReveal").addEventListener("click", revealSpell);
  $("orNext").addEventListener("click", nextOrtho);
  $("orPlay").addEventListener("click", () => orthoQ.item && speak(orthoQ.item.word, $("orPlay")));

  document.addEventListener("keydown", (e) => {
    if (activeTab() !== "listen" || !listenQ.row) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    if (/^[1-4]$/.test(e.key)) {
      e.preventDefault();
      $("lqOptions").children[Number(e.key) - 1]?.click();
    } else if (e.key === " ") {
      e.preventDefault();
      speak(letterSay(listenQ.row), $("lqPlay"));
    }
  });
}

init();
