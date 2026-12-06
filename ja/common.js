"use strict";

// Shared by the Minna no Nihongo pages: kana ↔ romaji, furigana markup, answer checking,
// verb / adjective conjugation, speech and small helpers.
// Needs mnn-data.js (MNN_LESSONS) loaded first; reads MNN_TEXTS / MNN_EXERCISES if present.

// ---------- Kana & romaji ----------

// Hiragana syllable → accepted romaji spellings (Hepburn first, then wāpuro variants).
const KANA_ROMAJI = (() => {
  const map = new Map();
  const rows = {
    "あいうえお": "a i u e o", "かきくけこ": "ka ki ku ke ko", "さしすせそ": "sa shi/si su se so",
    "たちつてと": "ta chi/ti tsu/tu te to", "なにぬねの": "na ni nu ne no", "はひふへほ": "ha hi fu/hu he ho",
    "まみむめも": "ma mi mu me mo", "やゆよ": "ya yu yo", "らりるれろ": "ra ri ru re ro", "わを": "wa wo/o",
    "がぎぐげご": "ga gi gu ge go", "ざじずぜぞ": "za ji/zi zu ze zo", "だぢづでど": "da ji/di zu/du de do",
    "ばびぶべぼ": "ba bi bu be bo", "ぱぴぷぺぽ": "pa pi pu pe po",
    "ぁぃぅぇぉ": "xa/la xi/li xu/lu xe/le xo/lo", "ゃゅょ": "xya/lya xyu/lyu xyo/lyo"
  };
  Object.entries(rows).forEach(([kana, roma]) => {
    const r = roma.split(" ");
    [...kana].forEach((k, i) => map.set(k, r[i].split("/")));
  });
  map.set("っ", ["xtsu", "ltsu", "xtu", "ltu"]);
  return map;
})();

const YOON_PREFIX = {
  き: ["ky"], し: ["sh", "sy"], ち: ["ch", "ty", "cy"], に: ["ny"], ひ: ["hy"], み: ["my"],
  り: ["ry"], ぎ: ["gy"], じ: ["j", "zy", "jy"], ぢ: ["dy", "j"], び: ["by"], ぴ: ["py"]
};
const YOON_VOWEL = { ゃ: "a", ゅ: "u", ょ: "o" };
// Katakana loanword sounds written with a small vowel (ティ, フォ …).
const EXTENDED = {
  てぃ: ["ti", "thi"], でぃ: ["di", "dhi"], とぅ: ["tu", "twu"], ふぁ: ["fa"], ふぃ: ["fi"], ふぇ: ["fe"], ふぉ: ["fo"],
  しぇ: ["she"], ちぇ: ["che"], じぇ: ["je"], うぃ: ["wi"], うぇ: ["we"], うぉ: ["wo"], ゔぁ: ["va"]
};

const toHiragana = (text) =>
  text.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));

// Characters that never need typing: spaces, punctuation, the "～" placeholder.
const SKIP_CHARS = /[\s　～〜~、。，．・「」『』（）()［］\[\]？！?!…]/g;

const isKana = (text) => /[぀-ヿ]/.test(text);
const hasKanji = (text) => /[一-鿿々]/.test(text);

// Turn kana (hiragana or katakana) into tokens; each token lists its accepted romaji.
function tokenizeKana(word) {
  const chars = [...toHiragana(word.replace(SKIP_CHARS, ""))];
  const tokens = [];
  let sokuon = false;

  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const next = chars[i + 1];
    let alts;

    if (YOON_PREFIX[ch] && YOON_VOWEL[next]) {
      alts = YOON_PREFIX[ch].map((p) => p + YOON_VOWEL[next]);
      for (const a of KANA_ROMAJI.get(ch)) for (const s of KANA_ROMAJI.get(next)) alts.push(a + s);
      i += 1;
    } else if (next && EXTENDED[ch + next]) {
      alts = [...EXTENDED[ch + next]];
      i += 1;
    } else if (ch === "っ") {
      sokuon = true;
      continue;
    } else if (ch === "ん") {
      tokens.push({ nasal: true, alts: [] });
      continue;
    } else if (ch === "ー") {
      // Long vowel mark: repeat the previous vowel, or type "-".
      const prev = tokens[tokens.length - 1];
      const vowel = prev && !prev.nasal ? prev.alts[0].slice(-1) : "";
      tokens.push({ alts: vowel ? [vowel, "-"] : ["-"] });
      continue;
    } else {
      alts = KANA_ROMAJI.get(ch) || [ch];
    }

    if (sokuon) {
      const doubled = alts.flatMap((a) => {
        if (/^[aeiou]/.test(a)) return [];
        const out = [a[0] + a];
        if (a.startsWith("ch")) out.push("t" + a);
        return out;
      });
      const spelledOut = KANA_ROMAJI.get("っ").flatMap((s) => alts.map((a) => s + a));
      alts = [...doubled, ...spelledOut];
      sokuon = false;
    }
    tokens.push({ alts });
  }
  if (sokuon) tokens.push({ alts: KANA_ROMAJI.get("っ") });

  // ん: "nn" / "n'" always work; a single "n" only when not followed by a vowel or y.
  tokens.forEach((tok, i) => {
    if (!tok.nasal) return;
    const after = tokens[i + 1];
    const ambiguous = after && after.alts.some((a) => /^[aeiouy]/.test(a));
    tok.alts = ambiguous ? ["n'", "nn"] : ["n", "nn", "n'"];
  });
  return tokens.map((t) => t.alts);
}

// Full match, or (prefix=true) "input could still become a valid answer".
function matchRomaji(tokens, input, prefix = false) {
  const walk = (ti, pos) => {
    if (pos === input.length) return prefix || ti === tokens.length;
    if (ti === tokens.length) return false;
    const rest = input.slice(pos);
    return tokens[ti].some((alt) =>
      rest.startsWith(alt) ? walk(ti + 1, pos + alt.length) : prefix && alt.startsWith(rest)
    );
  };
  return walk(0, 0);
}

// Greetings whose final は is read "wa".
const ROMAJI_OVERRIDES = { こんにちは: "konnichiwa", こんばんは: "konbanwa" };

function toRomaji(kana) {
  const clean = kana.replace(SKIP_CHARS, "");
  if (ROMAJI_OVERRIDES[clean]) return ROMAJI_OVERRIDES[clean];
  return tokenizeKana(clean).map((alts) => alts[0]).join("");
}

// Normalise what the learner typed: NFKC, lower case, no spaces/punctuation, long dash → "-".
function sanitizeAnswer(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[‐-―−]/g, "-")
    .replace(SKIP_CHARS, "");
}

// target: { kana, kanji? }. Input may be romaji, kana or kanji.
function answerMatches(target, input) {
  const typed = sanitizeAnswer(input);
  if (!typed) return false;
  const kana = toHiragana(target.kana.replace(SKIP_CHARS, ""));
  if (isKana(typed) || hasKanji(typed)) {
    const t = toHiragana(typed.replace(/-/g, "ー"));
    return t === kana || (!!target.kanji && t === toHiragana(target.kanji.replace(SKIP_CHARS, "")));
  }
  const override = ROMAJI_OVERRIDES[kana];
  if (override && typed === override) return true;
  return matchRomaji(tokenizeKana(kana), typed);
}

// "Could this still turn into a right answer?" (for colouring the field while typing).
function answerPrefix(target, input) {
  const typed = sanitizeAnswer(input);
  if (!typed || isKana(typed) || hasKanji(typed)) return true;
  const kana = toHiragana(target.kana.replace(SKIP_CHARS, ""));
  const override = ROMAJI_OVERRIDES[kana];
  return (override && override.startsWith(typed)) || matchRomaji(tokenizeKana(kana), typed, true);
}

// ---------- Furigana markup ----------
// Sentences are written as  私[わたし]は 学生[がくせい]です。 : a kanji run followed by its reading.
// A number may lead the run so the reading covers it too: 1,800円[せんはっぴゃくえん], 2[ふた]つ.

const RUBY_RE = /([0-9][0-9,、]*[一-鿿々〆ヶ]*|[一-鿿々〆ヶ]+)\[([^\]]+)\]/g;
const plainText = (text) => text.replace(RUBY_RE, "$1");   // kanji only (for speech)
const readingText = (text) => text.replace(RUBY_RE, "$2"); // kana only

function rubyNodes(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(RUBY_RE)) {
    if (m.index > last) out.push(document.createTextNode(text.slice(last, m.index)));
    const ruby = document.createElement("ruby");
    ruby.append(m[1]);
    const rt = document.createElement("rt");
    rt.textContent = m[2];
    ruby.appendChild(rt);
    out.push(ruby);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(document.createTextNode(text.slice(last)));
  return out;
}

function jaSpan(text, className = "") {
  const s = document.createElement("span");
  s.className = `jp ${className}`.trim();
  s.append(...rubyNodes(text));
  return s;
}

// Romaji of a whole sentence written with furigana markup.
// The particles は / へ / を (kana written outside the brackets, at the end of a word)
// are read "wa" / "e" / "o"; readings inside brackets are always read literally.
// For readability, particles right after a kanji / katakana word, ～さん, です and the question か
// are split off as separate words ("Tanaka-san ni hon o karimashita").
const PARTICLE_MARK = { は: "\u0001", へ: "\u0002", を: "\u0003" };
const MARK_ROMAJI = { "\u0001": " wa", "\u0002": " e", "\u0003": " o", "\u0004": "-san" };
const PUNCT_ROMAJI = { "。": ". ", "、": ", ", "？": "? ", "！": "! ", "…": "… ", "「": " \"", "」": "\" ", "　": " ", "・": " ", "（": " (", "）": ") " };
const WORD_END = "(?=[\\s　、。？！…「」]|$)";
const SPLIT_PARTICLES = "から|まで|より|じゃ|では|が|に|で|と|も|の|や";

function plainRomajiMarks(s, afterWord) {
  let t = s;
  if (afterWord) {
    t = t
      .replace(/^さん/, "\u0004")
      .replace(new RegExp(`^(${SPLIT_PARTICLES})${WORD_END}`), " $1")
      .replace(/^(でした|でしょう|です)/, " $1");
  }
  t = t
    .replace(/([ァ-ヶー])さん/g, "$1\u0004")
    .replace(new RegExp(`([ァ-ヶー\u0004])(${SPLIT_PARTICLES})${WORD_END}`, "g"), "$1 $2")
    .replace(/([぀-ヿー\u0004])(でした|でしょう|です)/g, "$1 $2")
    .replace(new RegExp(`(です|でした|でしょう|ます|ません|ました|ましょう)(か|よ|ね|から|が)${WORD_END}`, "g"), "$1 $2")
    .replace(/を/g, PARTICLE_MARK.を)
    .replace(new RegExp(`[はへ]${WORD_END}`, "g"), (p) => PARTICLE_MARK[p]);
  return t;
}

function sentenceRomaji(text) {
  let marked = "";
  let last = 0;
  for (const m of text.matchAll(RUBY_RE)) {
    marked += plainRomajiMarks(text.slice(last, m.index), last > 0) + m[2];
    last = m.index + m[0].length;
  }
  marked += plainRomajiMarks(text.slice(last), last > 0);
  const out = marked
    .split(/([぀-ヿー]+)/)
    .map((part, i) => {
      if (i % 2) return toRomaji(part).replace(/(xtsu|ltsu)$/, "");
      return [...part].map((ch) => MARK_ROMAJI[ch] ?? PUNCT_ROMAJI[ch] ?? (ch === "～" || ch === "〜" ? "" : ch)).join("");
    })
    .join("")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,?!…"])(?=\s|$)/g, "$1")
    .trim();
  // Capitalise the start of each sentence.
  return out.replace(/(^|[.?!…]\s+)([a-z])/g, (_, a, b) => a + b.toUpperCase());
}

// ---------- Lessons & words ----------

// Pages without Minna data (e.g. n2.html) load this file only for its helpers.
const ALL_LESSONS = (typeof MNN_LESSONS !== "undefined" ? MNN_LESSONS : []).map((lesson) => ({
  ...lesson,
  texts: (typeof MNN_TEXTS !== "undefined" && MNN_TEXTS[lesson.id]) || [],
  exercises: (typeof MNN_EXERCISES !== "undefined" && MNN_EXERCISES[lesson.id]) || []
}));
const lessonById = new Map(ALL_LESSONS.map((l) => [l.id, l]));

const WORD_TYPES = {
  "1": "Động từ nhóm I",
  "2": "Động từ nhóm II",
  "3": "Động từ nhóm III",
  i: "Tính từ đuôi い",
  na: "Tính từ đuôi な"
};

// Each word: [kana, kanji, meaning, Hán Việt, type]; type = "1" | "2" | "3" (verb group), "i", "na" or "".
const ALL_WORDS = ALL_LESSONS.flatMap((lesson) =>
  lesson.words.map(([kana, kanji = "", meaning, hv = "", type = ""], i) => ({
    id: `${lesson.id}-${i}`,
    lesson: lesson.id,
    lessonNo: lesson.no,
    kana,
    kanji,
    label: kanji || kana,
    meaning,
    hv,
    type,
    romaji: toRomaji(kana)
  }))
);

const isVerb = (w) => ["1", "2", "3"].includes(w.type);
const isAdj = (w) => w.type === "i" || w.type === "na";

// ---------- Conjugation ----------

// Group I: last kana of the masu stem → [ない-row, dictionary, て, た].
const GODAN = {
  い: ["わ", "う", "って", "った"], き: ["か", "く", "いて", "いた"], ぎ: ["が", "ぐ", "いで", "いだ"],
  し: ["さ", "す", "して", "した"], ち: ["た", "つ", "って", "った"], に: ["な", "ぬ", "んで", "んだ"],
  び: ["ば", "ぶ", "んで", "んだ"], み: ["ま", "む", "んで", "んだ"], り: ["ら", "る", "って", "った"]
};

const FORMS = [
  { id: "masen", type: "v", from: 4, label: "Phủ định (～ません)" },
  { id: "mashita", type: "v", from: 4, label: "Quá khứ (～ました)" },
  { id: "masendeshita", type: "v", from: 4, label: "Quá khứ phủ định (～ませんでした)" },
  { id: "tai", type: "v", from: 13, label: "Muốn làm (～たいです)" },
  { id: "te", type: "v", from: 14, label: "Thể て" },
  { id: "nai", type: "v", from: 17, label: "Thể ない" },
  { id: "dict", type: "v", from: 18, label: "Thể từ điển" },
  { id: "ta", type: "v", from: 19, label: "Thể た" },
  { id: "nakatta", type: "v", from: 20, label: "Thể なかった (quá khứ phủ định thường)" },
  { id: "adjNeg", type: "adj", from: 8, label: "Tính từ · phủ định" },
  { id: "adjPast", type: "adj", from: 12, label: "Tính từ · quá khứ" },
  { id: "adjPastNeg", type: "adj", from: 12, label: "Tính từ · quá khứ phủ định" },
  { id: "adjTe", type: "adj", from: 16, label: "Tính từ · thể て (～くて / ～で)" },
  { id: "adjNaru", type: "adj", from: 19, label: "Tính từ · trở nên (～くなります / ～になります)" }
];
const formById = new Map(FORMS.map((f) => [f.id, f]));

// Apply `fn(stemEnd)` to the tail of both the kana and the kanji spelling of a masu-form verb.
function swapTail(word, cut, add) {
  const k = word.kanji || word.kana;
  return { kana: word.kana.slice(0, -cut) + add, kanji: k.slice(0, -cut) + add };
}

// Plain forms of a verb: { nai, dict, te, ta } as {kana, kanji}, plus a short rule for feedback.
function verbForms(word) {
  const kanji = word.kanji || word.kana;
  const stemKana = word.kana.slice(0, -2); // drop ます
  const stemKanji = kanji.slice(0, -2);
  const out = {};
  const both = (ending, cutKana = 0, cutKanji = cutKana) => ({
    kana: stemKana.slice(0, stemKana.length - cutKana) + ending,
    kanji: stemKanji.slice(0, stemKanji.length - cutKanji) + ending
  });

  if (word.type === "3" && kanji.endsWith("来ます")) {
    out.nai = { kana: stemKana.slice(0, -1) + "こない", kanji: stemKanji + "ない" };
    out.dict = { kana: stemKana.slice(0, -1) + "くる", kanji: stemKanji + "る" };
    out.te = { kana: stemKana + "て", kanji: stemKanji + "て" };
    out.ta = { kana: stemKana + "た", kanji: stemKanji + "た" };
    out.rule = "Nhóm III: きます → こない / くる / きて / きた";
  } else if (word.type === "3") {
    out.nai = both("しない", 1);
    out.dict = both("する", 1);
    out.te = both("して", 1);
    out.ta = both("した", 1);
    out.rule = "Nhóm III: します → しない / する / して / した";
  } else if (word.type === "2") {
    out.nai = both("ない");
    out.dict = both("る");
    out.te = both("て");
    out.ta = both("た");
    out.rule = "Nhóm II: bỏ ます rồi thêm ない / る / て / た";
  } else {
    const last = stemKana.slice(-1);
    const row = GODAN[last] || GODAN["り"];
    const iku = /(い|行)きます$/.test(word.kana) && /行きます$/.test(kanji);
    out.nai = both(row[0] + "ない", 1);
    out.dict = both(row[1], 1);
    out.te = both(iku ? "って" : row[2], 1);
    out.ta = both(iku ? "った" : row[3], 1);
    if (word.kana.endsWith("あります")) out.nai = { kana: stemKana.slice(0, -2) + "ない", kanji: stemKanji.slice(0, -2) + "ない" };
    out.rule = iku
      ? "Nhóm I, ngoại lệ: いきます → いって / いった"
      : `Nhóm I: …${last}ます → …${row[0]}ない / …${row[1]} / …${row[2]} / …${row[3]}`;
    if (word.kana.endsWith("あります")) out.rule = "Ngoại lệ: あります → ない (thể ない)";
  }
  return out;
}

// Accepted answers (first = main) for one form of a verb or adjective, plus the rule to show.
function conjugate(word, formId) {
  if (isVerb(word)) {
    const masu = { kana: word.kana, kanji: word.kanji || word.kana };
    const polite = (ending) => [swapTail(masu, 2, ending)];
    const v = verbForms(word);
    const stemRule = "Bỏ ます, thêm đuôi mới";
    switch (formId) {
      case "masen": return { answers: polite("ません"), rule: stemRule };
      case "mashita": return { answers: polite("ました"), rule: stemRule };
      case "masendeshita": return { answers: polite("ませんでした"), rule: stemRule };
      case "tai": return { answers: polite("たいです"), rule: "Bỏ ます, thêm たいです" };
      case "te": return { answers: [v.te], rule: v.rule };
      case "nai": return { answers: [v.nai], rule: v.rule };
      case "dict": return { answers: [v.dict], rule: v.rule };
      case "ta": return { answers: [v.ta], rule: v.rule };
      case "nakatta": {
        const cut = (f) => ({ kana: f.kana.slice(0, -1) + "かった", kanji: f.kanji.slice(0, -1) + "かった" });
        return { answers: [cut(v.nai)], rule: `Thể ない: bỏ い thêm かった (${v.nai.kana} → ${cut(v.nai).kana})` };
      }
    }
  }
  if (word.type === "i") {
    const ii = word.kana === "いい";
    const stem = (f) => (ii ? "よ" : f.slice(0, -1));
    const make = (ending) => ({ kana: stem(word.kana) + ending, kanji: ii ? "よ" + ending : stem(word.kanji || word.kana) + ending });
    const rule = ii ? "Ngoại lệ: いい → よ…" : "Tính từ い: bỏ い, thêm đuôi mới";
    switch (formId) {
      case "adjNeg": return { answers: [make("くないです"), make("くありません")], rule };
      case "adjPast": return { answers: [make("かったです")], rule };
      case "adjPastNeg": return { answers: [make("くなかったです"), make("くありませんでした")], rule };
      case "adjTe": return { answers: [make("くて")], rule };
      case "adjNaru": return { answers: [make("くなります")], rule };
    }
  }
  if (word.type === "na") {
    const make = (ending) => ({ kana: word.kana + ending, kanji: (word.kanji || word.kana) + ending });
    const rule = "Tính từ な: giữ nguyên, đổi phần đuôi";
    switch (formId) {
      case "adjNeg": return { answers: [make("じゃありません"), make("ではありません")], rule };
      case "adjPast": return { answers: [make("でした")], rule };
      case "adjPastNeg": return { answers: [make("じゃありませんでした"), make("ではありませんでした")], rule };
      case "adjTe": return { answers: [make("で")], rule };
      case "adjNaru": return { answers: [make("になります")], rule };
    }
  }
  return null;
}

// Dictionary-style label: verbs in ます form, な-adjectives with [な].
const baseLabel = (w) => (w.type === "na" ? `${w.label}[な]` : w.label);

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

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ---------- Speech (ja-JP) ----------

const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
let jaVoice = null;
function pickJaVoice() {
  const voices = canSpeak ? speechSynthesis.getVoices() : [];
  jaVoice = voices.find((v) => /^ja/i.test(v.lang)) || null;
}
if (canSpeak) {
  pickJaVoice();
  speechSynthesis.addEventListener?.("voiceschanged", pickJaVoice);
}

function utterance(text) {
  const u = new SpeechSynthesisUtterance(plainText(text).replace(/[～〜]/g, ""));
  u.lang = "ja-JP";
  if (jaVoice) u.voice = jaVoice;
  u.rate = 0.85;
  return u;
}

function speak(text, el) {
  if (!canSpeak || !text) return;
  speechSynthesis.cancel();
  const u = utterance(text);
  if (el) {
    el.classList.add("playing");
    const done = () => el.classList.remove("playing");
    u.onend = done;
    u.onerror = done;
  }
  speechSynthesis.speak(u);
}
