"use strict";

// Phần 3: luyện đọc từ và câu, trắc nghiệm, nghe & gõ, flashcard.

// ---------- Dữ liệu dựng sẵn ----------

const ALL_FR_WORDS = FR_WORD_GROUPS.flatMap(([theme, list], g) => list.map(([word, ipa, meaning]) => ({ word, ipa, meaning, theme: g })));
const ALL_FR_SENTENCES = FR_SENTENCE_GROUPS.flatMap(([, list]) => list.map(([fr, ipa, vi]) => ({ word: fr, ipa, meaning: vi })));

const view = { theme: "all" };
const SAVE_KEY = "frReadingLast";

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ theme: view.theme }));
  } catch {
    // Không có storage: bỏ qua.
  }
}

const pool = () => (view.theme === "all" ? ALL_FR_WORDS : ALL_FR_WORDS.filter((w) => w.theme === Number(view.theme)));

// ---------- Tab: Từ vựng ----------

function wordButton(w) {
  const b = el("button", "wordBtn");
  b.type = "button";
  b.append(el("b", "frWord", w.word), el("span", "ipa", `/${w.ipa}/`), el("span", "meaning", w.meaning));
  b.addEventListener("click", () => speak(w.word, b));
  return b;
}

function renderWords() {
  const groups = FR_WORD_GROUPS.map(([theme], g) => [theme, ALL_FR_WORDS.filter((w) => w.theme === g)]).filter(
    (_, g) => view.theme === "all" || g === Number(view.theme)
  );
  $("wordList").replaceChildren(
    ...groups.map(([theme, words]) => {
      const section = el("section", "chartSection");
      section.appendChild(el("h3", "", `${theme} · ${words.length} từ`));
      const grid = el("div", "wordGrid");
      words.forEach((w) => grid.appendChild(wordButton(w)));
      section.appendChild(grid);
      return section;
    })
  );
}

// ---------- Tab: Câu ----------

function renderSentences() {
  $("sentenceList").replaceChildren(
    ...FR_SENTENCE_GROUPS.map(([title, list]) => {
      const section = el("section", "sentenceGroup");
      const head = el("div", "sentenceHead");
      const play = el("button", "ghost playAll", "▶ Nghe cả đoạn");
      play.type = "button";
      head.append(el("h3", "", title), play);
      const lines = list.map(([fr, ipa, vi]) => {
        const b = el("button", "sentenceLine");
        b.type = "button";
        const frEl = el("span", "frLine");
        frEl.append(...liaisonNodes(fr));
        b.append(frEl, el("span", "ipa", `/${ipa}/`), el("span", "meaning", vi));
        b.addEventListener("click", () => speak(fr, b));
        return [fr, b];
      });
      play.addEventListener("click", () => speakSequence(lines));
      section.append(head, ...lines.map(([, b]) => b));
      return section;
    })
  );
}

// ---------- Tab: Trắc nghiệm ----------

const quizQ = { item: null, streak: 0, done: false };

// Đáp án nhiễu: ưu tiên từ giống về mặt chữ (cùng chữ đầu, độ dài gần nhau).
function similarWords(item, list, key) {
  const seen = new Set([item[key]]);
  const score = (w) => {
    let s = Math.random();
    if (w.word[0] === item.word[0]) s += 2;
    if (w.word.slice(0, 2) === item.word.slice(0, 2)) s += 1;
    if (Math.abs(w.word.length - item.word.length) <= 1) s += 1;
    if (w.ipa[0] === item.ipa[0]) s += 1;
    return s;
  };
  return list
    .filter((w) => w !== item)
    .map((w) => [score(w), w])
    .sort((a, b) => b[0] - a[0])
    .map(([, w]) => w)
    // Không lấy từ đồng âm (vin / vingt) hay chỉ khác dấu.
    .filter((w) => !seen.has(w[key]) && w.ipa !== item.ipa && foldAccents(w.word) !== foldAccents(item.word) && seen.add(w[key]))
    .slice(0, 3);
}

function nextQuiz() {
  setFeedback($("quizFeedback"), "", true);
  const mode = $("quizMode").value;
  const list = pool().length >= 4 ? pool() : ALL_FR_WORDS;
  const item = pickFresh(list, quizQ.item);
  Object.assign(quizQ, { item, done: false });
  const listen = mode === "listen";
  $("quizPlay").classList.toggle("hidden", !listen);
  if (listen) $("quizPrompt").textContent = "？";
  else $("quizPrompt").textContent = item.word;

  const key = mode === "read" ? "ipa" : mode === "meaning" ? "meaning" : "word";
  const wrong = similarWords(item, mode === "meaning" || list.length < 8 ? ALL_FR_WORDS : list, key);
  const label = (w) => (mode === "read" ? [el("span", "ipa", `/${w.ipa}/`)] : mode === "meaning" ? w.meaning : w.word);
  renderOptions(
    $("quizOptions"),
    shuffle([item, ...wrong]).map((w) => ({ label: label(w), correct: w === item })),
    (ok) => {
      quizQ.done = true;
      quizQ.streak = ok ? quizQ.streak + 1 : 0;
      bumpStreak($("quizStreak"), $("quizStreakCount"), quizQ.streak);
      $("quizPrompt").textContent = item.word;
      setFeedback($("quizFeedback"), [`${ok ? "✓ Đúng" : "Đáp án"}: `, el("b", "", item.word), " ", ipaSpan(item.ipa), ` – ${item.meaning}`], ok);
      if (!listen) speak(item.word);
      setTimeout(() => quizQ.item === item && quizQ.done && activeTab() === "quiz" && nextQuiz(), ok ? 1600 : 3000);
    },
    mode === "meaning" ? "meaningOpt" : "wordOpt"
  );
  if (listen) speak(item.word, $("quizPlay"));
}

// ---------- Tab: Nghe & gõ ----------

const dictQ = { item: null, revealed: false, streak: 0 };

function nextDictation() {
  const sentences = ALL_FR_SENTENCES.filter((s) => s.word.split(/[\s‿]+/).length <= 6);
  const item = pickFresh($("dictMode").value === "sentence" ? sentences : pool(), dictQ.item);
  Object.assign(dictQ, { item, revealed: false });
  $("dictAnswer").value = "";
  $("dictHint").textContent = `Nghĩa: ${item.meaning}`;
  setFeedback($("dictFeedback"), "", true);
  speak(item.word, $("dictPlay"), 0.8);
  $("dictAnswer").focus();
}

function submitDictation(e) {
  e.preventDefault();
  const item = dictQ.item;
  if (!item || !$("dictAnswer").value.trim()) return;
  const result = checkFrench(item.word, $("dictAnswer").value, $("dictStrict").checked);
  if (result === "ok") {
    if (!dictQ.revealed) dictQ.streak += 1;
    bumpStreak($("dictStreak"), $("dictStreakCount"), dictQ.streak);
    setFeedback($("dictFeedback"), ["✓ Đúng: ", el("b", "", plainFr(item.word)), " ", ipaSpan(item.ipa)], true);
    const shown = item;
    setTimeout(() => dictQ.item === shown && activeTab() === "dictation" && nextDictation(), 1500);
    return;
  }
  dictQ.streak = 0;
  bumpStreak($("dictStreak"), $("dictStreakCount"), 0);
  setFeedback($("dictFeedback"), result === "accent" ? "Đúng chữ nhưng sai hoặc thiếu dấu." : "Chưa đúng. Nghe lại hoặc bấm Ra đáp án.", false);
  $("dictAnswer").select();
}

function revealDictation() {
  const item = dictQ.item;
  if (!item) return;
  dictQ.revealed = true;
  dictQ.streak = 0;
  bumpStreak($("dictStreak"), $("dictStreakCount"), 0);
  setFeedback($("dictFeedback"), ["Đáp án: ", el("b", "", plainFr(item.word)), " ", ipaSpan(item.ipa)], true);
  $("dictAnswer").value = plainFr(item.word);
  $("dictAnswer").select();
}

// ---------- Tab: Flashcard ----------

const flashQ = { item: null, flipped: false };

function renderFlash() {
  const { item, flipped } = flashQ;
  if (!item) return;
  const audio = $("flashFront").value === "audio";
  const front = $("flashFrontFace");
  front.replaceChildren(audio ? el("span", "flashListen", "🔊 Nghe rồi đoán") : el("span", "flashWord", item.word));
  const back = $("flashBackFace");
  back.replaceChildren(el("span", "flashWord small", item.word), el("span", "ipa flashIpa", `/${item.ipa}/`), el("span", "flashMeaning", item.meaning));
  front.classList.toggle("hidden", flipped);
  back.classList.toggle("hidden", !flipped);
}

function nextFlash() {
  flashQ.item = pickFresh(pool(), flashQ.item);
  flashQ.flipped = false;
  renderFlash();
  if ($("flashFront").value === "audio") speak(flashQ.item.word, $("flashSpeak"));
}

function flipFlash() {
  if (!flashQ.item) return;
  flashQ.flipped = !flashQ.flipped;
  renderFlash();
  if (flashQ.flipped) speak(flashQ.item.word, $("flashSpeak"));
}

// ---------- Wiring ----------

function applyTheme() {
  save();
  renderWords();
  if (quizQ.item) nextQuiz();
  if (dictQ.item && $("dictMode").value === "word") nextDictation();
  if (flashQ.item) nextFlash();
}

function init() {
  const saved = loadSaved();
  const themes = [["all", `Tất cả (${ALL_FR_WORDS.length} từ)`], ...FR_WORD_GROUPS.map(([t, l], g) => [String(g), `${t} (${l.length})`])];
  $("theme").replaceChildren(...themes.map(([v, t]) => Object.assign(el("option", "", t), { value: v })));
  if (themes.some(([v]) => v === saved.theme)) view.theme = saved.theme;
  $("theme").value = view.theme;

  renderWords();
  renderSentences();
  showSpeechWarning();
  accentKeyboard($("dictKeys"), $("dictAnswer"));

  const syncView = () => {
    document.body.classList.toggle("hideIpa", !$("showIpa").checked);
    document.body.classList.toggle("hideMeaning", !$("showMeaning").checked);
  };
  $("showIpa").addEventListener("change", syncView);
  $("showMeaning").addEventListener("change", syncView);
  $("theme").addEventListener("change", () => {
    view.theme = $("theme").value;
    applyTheme();
  });

  bindTabs((name) => {
    if (name === "quiz" && !quizQ.item) nextQuiz();
    if (name === "dictation" && !dictQ.item) nextDictation();
    if (name === "flash" && !flashQ.item) nextFlash();
  });

  $("quizNext").addEventListener("click", nextQuiz);
  $("quizMode").addEventListener("change", nextQuiz);
  $("quizPlay").addEventListener("click", () => quizQ.item && speak(quizQ.item.word, $("quizPlay")));
  $("dictForm").addEventListener("submit", submitDictation);
  $("dictNext").addEventListener("click", nextDictation);
  $("dictMode").addEventListener("change", nextDictation);
  $("dictReveal").addEventListener("click", revealDictation);
  $("dictPlay").addEventListener("click", () => dictQ.item && speak(dictQ.item.word, $("dictPlay"), 0.8));
  $("flashCard").addEventListener("click", flipFlash);
  $("flashNextBtn").addEventListener("click", nextFlash);
  $("flashFront").addEventListener("change", nextFlash);
  $("flashSpeak").addEventListener("click", () => flashQ.item && speak(flashQ.item.word, $("flashSpeak")));

  document.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    const tab = activeTab();
    if (tab === "quiz" && /^[1-4]$/.test(e.key)) {
      e.preventDefault();
      $("quizOptions").children[Number(e.key) - 1]?.click();
    } else if (tab === "quiz" && e.key === " " && quizQ.item && $("quizMode").value === "listen") {
      e.preventDefault();
      speak(quizQ.item.word, $("quizPlay"));
    } else if (tab === "flash" && e.key === " ") {
      e.preventDefault();
      flipFlash();
    } else if (tab === "flash" && e.key === "ArrowRight") {
      e.preventDefault();
      nextFlash();
    }
  });
}

init();
