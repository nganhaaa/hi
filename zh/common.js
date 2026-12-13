"use strict";

// Shared by every page of the Chinese course: pinyin tools, speech and small helpers.
// Needs data.js loaded first.

// ---------- Data ----------

const TONE_MARKS = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", "ü": "ǖǘǚǜ" };
const MARK_TO_TONE = new Map();
Object.entries(TONE_MARKS).forEach(([base, marks]) =>
  [...marks].forEach((m, i) => MARK_TO_TONE.set(m, [base, i + 1]))
);

const syllablesOf = (pinyin) => pinyin.split(" ");

function syllableTone(syl) {
  for (const ch of syl.normalize("NFC").toLowerCase()) if (MARK_TO_TONE.has(ch)) return MARK_TO_TONE.get(ch)[1];
  return 5;
}

function stripTones(text) {
  return [...text.normalize("NFC")].map((ch) => {
    const lower = ch.toLowerCase();
    if (!MARK_TO_TONE.has(lower)) return ch;
    const base = MARK_TO_TONE.get(lower)[0];
    return ch === lower ? base : base.toUpperCase();
  }).join("");
}

// "nǚ ér" → "nǚ'ér": standard word display, apostrophe before a/o/e syllables.
function joinPinyin(pinyin) {
  return syllablesOf(pinyin).reduce((out, syl, i) => {
    if (i > 0 && /^[aoeāáǎàōóǒòēéěè]/i.test(syl)) return `${out}'${syl}`;
    return out + syl;
  }, "");
}

// Every lesson of every course, in course order.
const ALL_LESSONS = COURSES.flatMap((course) =>
  course.lessons.map((lesson) => ({
    ...lesson,
    course: course.id,
    texts: (typeof LESSON_TEXTS !== "undefined" && LESSON_TEXTS[lesson.id]) || [],
    exercises: (typeof HSK_EXERCISES !== "undefined" && HSK_EXERCISES[lesson.id]) || []
  }))
);
const lessonById = new Map(ALL_LESSONS.map((l) => [l.id, l]));
const courseById = new Map(COURSES.map((c) => [c.id, c]));

const ALL_WORDS = ALL_LESSONS.flatMap((lesson) =>
  lesson.words.map(([hanzi, pinyin, meaning, hv, alts = []], i) => ({
    id: `${lesson.id}-${i}`,
    lesson: lesson.id,
    course: lesson.course,
    hanzi,
    pinyin,
    display: joinPinyin(pinyin),
    alts,
    meaning,
    hv,
    chars: [...hanzi]
  }))
);

// ---------- Pinyin parsing ----------

// Reduce any pinyin spelling (tone marks or tone numbers) to its letters plus the
// ordered list of marked tones. Neutral tone (5/0/unmarked) is not recorded.
function parsePinyin(text) {
  const s = text.normalize("NFC").toLowerCase().replace(/u:/g, "ü").replace(/v/g, "ü");
  let letters = "";
  const tones = [];
  for (const ch of s) {
    if (MARK_TO_TONE.has(ch)) {
      const [base, tone] = MARK_TO_TONE.get(ch);
      letters += base;
      tones.push(tone);
    } else if (ch >= "1" && ch <= "4") {
      tones.push(Number(ch));
    } else if (/[a-zü]/.test(ch)) {
      letters += ch;
    }
  }
  return { letters, tones };
}

const acceptedForms = (word) => [word.pinyin, ...word.alts];

// Returns "ok", "tone" (letters right, tones wrong) or "bad".
function checkPinyin(word, input, strictTone) {
  const user = parsePinyin(input);
  if (!user.letters) return "bad";
  let lettersOk = false;
  for (const form of acceptedForms(word)) {
    const ref = parsePinyin(form);
    if (ref.letters !== user.letters) continue;
    lettersOk = true;
    if (!strictTone) return "ok";
    if (ref.tones.join() === user.tones.join()) return "ok";
  }
  return lettersOk ? "tone" : "bad";
}

function markSyllable(syl, tone) {
  const s = syl.toLowerCase().replace(/u:|v/g, "ü");
  if (tone < 1 || tone > 4) return s;
  let idx = s.search(/[ae]/);
  if (idx < 0) idx = s.indexOf("ou");
  if (idx < 0) for (let i = s.length - 1; i >= 0 && idx < 0; i -= 1) if ("aeiouü".includes(s[i])) idx = i;
  if (idx < 0) return s + tone;
  return s.slice(0, idx) + TONE_MARKS[s[idx]][tone - 1] + s.slice(idx + 1);
}

// "ni3 hao3" / "ni3hao3" → "nǐ hǎo" / "nǐhǎo" (live preview while typing).
const numbersToMarks = (text) => text.replace(/([a-zü:]+)([0-5])/gi, (_, syl, t) => markSyllable(syl, Number(t)));

// ---------- Helpers ----------

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Random item that differs from `last` whenever the list allows it.
function pickFresh(list, last) {
  const fresh = list.filter((w) => w !== last);
  return pickRandom(fresh.length ? fresh : list);
}

function setFeedback(node, msg, ok) {
  node.replaceChildren();
  node.classList.remove("ok", "bad");
  if (!msg) return;
  if (typeof msg === "string") node.textContent = msg;
  else node.append(...msg);
  node.classList.add(ok ? "ok" : "bad");
}

const hanziSpan = (text) => {
  const s = document.createElement("span");
  s.className = "hz";
  s.textContent = text;
  return s;
};

function bumpStreak(badge, countEl, value) {
  const prev = Number(countEl.textContent) || 0;
  countEl.textContent = value;
  badge.classList.toggle("hot", value > 0);
  badge.classList.remove("bump");
  if (value > prev) {
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
}

// ---------- Speech (zh-CN) ----------

const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
let zhVoice = null;
function pickZhVoice() {
  const voices = canSpeak ? speechSynthesis.getVoices() : [];
  zhVoice = voices.find((v) => /^zh[-_]CN/i.test(v.lang)) || voices.find((v) => /^zh/i.test(v.lang)) || null;
}
if (canSpeak) {
  pickZhVoice();
  speechSynthesis.addEventListener?.("voiceschanged", pickZhVoice);
}

function speak(text, el) {
  if (!canSpeak || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  if (zhVoice) u.voice = zhVoice;
  u.rate = 0.8;
  if (el) {
    el.classList.add("playing");
    const done = () => el.classList.remove("playing");
    u.onend = done;
    u.onerror = done;
  }
  speechSynthesis.speak(u);
}

// ---------- Characters ----------

// One entry per distinct hanzi, with the syllable it is read as in its word.
function charEntries(words) {
  const map = new Map();
  // Single-character words first so 好 is "hǎo – tốt", not a piece of 你好; words whose
  // syllables line up with their characters before erhua words (儿 = ér, not nǎr).
  const aligned = (w) => (syllablesOf(w.pinyin).length === w.chars.length ? 0 : 1);
  const ordered = [...words].sort((a, b) => aligned(a) - aligned(b) || a.chars.length - b.chars.length);
  ordered.forEach((w) => {
    const syl = syllablesOf(w.pinyin);
    w.chars.forEach((ch, i) => {
      if (map.has(ch)) return;
      const reading = syl.length === w.chars.length ? syl[i] : w.display;
      map.set(ch, { char: ch, pinyin: reading.toLowerCase(), word: w });
    });
  });
  // Keep the textbook order of the source list.
  const order = new Map(words.flatMap((w) => w.chars).map((ch, i) => [ch, i]).reverse());
  return [...map.values()].sort((a, b) => order.get(a.char) - order.get(b.char));
}

const ALL_CHARS = charEntries(ALL_WORDS);

