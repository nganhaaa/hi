"use strict";

// Dùng chung cho mọi trang của khoá tiếng Pháp: phát âm fr-FR, so đáp án có dấu, bàn phím dấu, helper.

const $ = (id) => document.getElementById(id);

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

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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

// "ch{au}d|nóng" → { fr: "ch{au}d", vi: "nóng" }
function splitExample(text) {
  const [fr, vi = ""] = text.split("|");
  return { fr, vi };
}

// Bỏ ký hiệu đánh dấu: {} (chữ đang học), () (chữ câm), ‿ (nối âm).
const plainFr = (text) => text.replace(/[{}()]/g, "").replace(/‿/g, " ");

// "ch{au}d" → nút văn bản với phần trong {} được tô màu.
function markedNodes(text) {
  return text.split(/[{}]/).map((part, i) => (i % 2 ? el("mark", "hl", part) : document.createTextNode(part)));
}

// Câu có ‿: hiện dấu nối nhỏ giữa hai từ.
function liaisonNodes(text) {
  return text.split("‿").flatMap((part, i) => (i ? [el("span", "liaison", "‿"), document.createTextNode(part)] : [document.createTextNode(part)]));
}

const ipaSpan = (ipa) => el("span", "ipa", `/${ipa}/`);

// ---------- So đáp án ----------

const foldAccents = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");

function normAnswer(s) {
  return s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/‿/g, " ")
    .replace(/[.,!?;:«»"…]/g, " ")
    .replace(/-/g, " ")
    .replace(/\s*'\s*/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/oe/g, "œ");
}

// "ok" | "accent" (đúng chữ, sai dấu) | "bad"
function checkFrench(target, input, strictAccents) {
  const t = normAnswer(plainFr(target));
  const u = normAnswer(input);
  if (!u) return "bad";
  if (t === u) return "ok";
  if (foldAccents(t) === foldAccents(u)) return strictAccents ? "accent" : "ok";
  return "bad";
}

// ---------- Bàn phím dấu ----------

const ACCENT_KEYS = ["é", "è", "ê", "ë", "à", "â", "ç", "î", "ï", "ô", "û", "ù", "œ"];

// Thêm hàng nút chữ có dấu; bấm để chèn vào ô nhập tại vị trí con trỏ. Giữ Shift để viết hoa.
function accentKeyboard(container, input) {
  container.classList.add("accentKeys");
  container.replaceChildren(
    ...ACCENT_KEYS.map((ch) => {
      const b = el("button", "ghost accentKey", ch);
      b.type = "button";
      b.title = `Chèn ${ch} (Shift: viết hoa)`;
      b.addEventListener("mousedown", (e) => e.preventDefault());
      b.addEventListener("click", (e) => {
        const text = e.shiftKey ? ch.toUpperCase() : ch;
        const start = input.selectionStart ?? input.value.length;
        const end = input.selectionEnd ?? input.value.length;
        input.value = input.value.slice(0, start) + text + input.value.slice(end);
        input.focus();
        input.setSelectionRange(start + text.length, start + text.length);
        input.dispatchEvent(new Event("input"));
      });
      return b;
    })
  );
}

// ---------- Phát âm (fr-FR) ----------

const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
const VOICE_KEY = "frVoiceName";
let frVoice = null;

// Giọng ưu tiên (giọng Pháp chuẩn, nghe tự nhiên) và giọng hiệu ứng không bao giờ tự chọn.
const VOICE_PREFER = [/google fran/i, /audrey/i, /aurélie|aurelie/i, /marie/i, /thomas/i, /microsoft (denise|eloise|henri|julie|paul|hortense)/i, /flo\b/i, /sandy/i, /shelley/i];
const VOICE_NOVELTY = /grandpa|grandma|jacques|rocko|eddy|reed/i;

const frVoices = () => (canSpeak ? speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang)) : []);

function voiceRank(v) {
  const i = VOICE_PREFER.findIndex((re) => re.test(v.name));
  let score = i >= 0 ? i : VOICE_PREFER.length;
  if (/premium|enhanced|nâng cao|cao cấp/i.test(v.name)) score -= 0.5;
  if (!/^fr[-_]FR/i.test(v.lang)) score += 20; // fr-CA, fr-BE… sau giọng Pháp chuẩn
  if (VOICE_NOVELTY.test(v.name)) score += 40;
  return score;
}

function savedVoiceName() {
  try {
    return localStorage.getItem(VOICE_KEY) || "";
  } catch {
    return "";
  }
}

function pickFrVoice() {
  const voices = frVoices();
  const saved = savedVoiceName();
  frVoice = voices.find((v) => v.name === saved) || [...voices].sort((a, b) => voiceRank(a) - voiceRank(b))[0] || null;
  renderVoicePicker();
}

// Ô chọn giọng đọc, chèn vào cuối phần đầu trang (.hero).
function renderVoicePicker() {
  const hero = document.querySelector(".hero");
  const voices = frVoices();
  if (!hero || !voices.length) return;
  let box = document.getElementById("voicePick");
  if (!box) {
    box = el("div", "voicePick");
    box.id = "voicePick";
    const label = el("label", "", "Giọng đọc ");
    const select = el("select");
    select.id = "voiceSelect";
    label.appendChild(select);
    const test = el("button", "ghost", "▶ Thử");
    test.type = "button";
    test.addEventListener("click", () => speak("Bonjour ! Je m'appelle Lan. J'habite à Paris.", test));
    select.addEventListener("change", () => {
      try {
        localStorage.setItem(VOICE_KEY, select.value);
      } catch {
        // Không có storage: chỉ đổi cho trang này.
      }
      frVoice = frVoices().find((v) => v.name === select.value) || frVoice;
      speak("Bonjour !", test);
    });
    box.append(label, test);
    hero.appendChild(box);
  }
  const select = document.getElementById("voiceSelect");
  const sorted = [...voices].sort((a, b) => voiceRank(a) - voiceRank(b));
  select.replaceChildren(
    ...sorted.map((v) => {
      const region = /^fr[-_]FR/i.test(v.lang) ? "Pháp" : v.lang.replace(/^fr[-_]?/i, "") || "khác";
      const o = el("option", "", `${v.name} · ${region}${v.localService ? "" : " · cần mạng"}`);
      o.value = v.name;
      return o;
    })
  );
  if (frVoice) select.value = frVoice.name;
}

if (canSpeak) {
  pickFrVoice();
  speechSynthesis.addEventListener?.("voiceschanged", pickFrVoice);
  document.addEventListener("DOMContentLoaded", renderVoicePicker);
}

function speak(text, node, rate = 0.85) {
  if (!canSpeak || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plainFr(text));
  u.lang = "fr-FR";
  if (frVoice) u.voice = frVoice;
  u.rate = rate;
  if (node) {
    node.classList.add("playing");
    const done = () => node.classList.remove("playing");
    u.onend = done;
    u.onerror = done;
  }
  speechSynthesis.speak(u);
}

// Đọc lần lượt nhiều câu; mỗi câu gắn với một phần tử để tô khi đang đọc.
function speakSequence(items, rate = 0.85) {
  if (!canSpeak || !items.length) return;
  speechSynthesis.cancel();
  items.forEach(([text, node]) => {
    const u = new SpeechSynthesisUtterance(plainFr(text));
    u.lang = "fr-FR";
    if (frVoice) u.voice = frVoice;
    u.rate = rate;
    if (node) {
      u.onstart = () => node.classList.add("playing");
      const done = () => node.classList.remove("playing");
      u.onend = done;
      u.onerror = done;
    }
    speechSynthesis.speak(u);
  });
}

function showSpeechWarning() {
  if (!canSpeak) $("speechWarning")?.classList.remove("hidden");
  // Giọng đọc có thể nạp muộn: kiểm tra lại sau một lúc.
  setTimeout(() => {
    if (canSpeak && !frVoice && speechSynthesis.getVoices().length) $("speechWarning")?.classList.remove("hidden");
  }, 1500);
}

// ---------- Tabs ----------

function bindTabs(onSwitch) {
  const tabs = [...document.querySelectorAll(".tab")];
  const switchTab = (name) => {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    document.querySelectorAll(".tabBody").forEach((b) => b.classList.toggle("active", b.id === `tab-${name}`));
    onSwitch?.(name);
  };
  tabs.forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  const wanted = new URLSearchParams(location.search).get("tab");
  if (wanted && tabs.some((t) => t.dataset.tab === wanted)) switchTab(wanted);
  return switchTab;
}

const activeTab = () => document.querySelector(".tab.active")?.dataset.tab;

// Nút lựa chọn trắc nghiệm: chỉ tính đúng khi chọn đúng ngay lần đầu.
// options: [{ label: node|string, correct: bool }], onDone(okFirstTry)
function renderOptions(box, options, onDone, className = "") {
  let tried = false;
  let finished = false;
  box.replaceChildren(
    ...options.map((opt) => {
      const b = el("button", `optionBtn frOpt ${className}`.trim());
      b.type = "button";
      if (typeof opt.label === "string") b.textContent = opt.label;
      else b.append(...[].concat(opt.label));
      b.addEventListener("click", () => {
        if (finished) return;
        if (opt.correct) {
          finished = true;
          b.classList.add("optionBtnCorrect");
          [...box.children].forEach((x) => (x.disabled = true));
          onDone(!tried, b);
        } else {
          tried = true;
          b.classList.add("optionBtnWrong");
          b.disabled = true;
          opt.onWrong?.();
        }
      });
      return b;
    })
  );
}
