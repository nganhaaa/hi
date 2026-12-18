"use strict";

// Phần 2: bảng âm, chữ → cách đọc, ghép vần, quy tắc đọc và các bài tập đọc (âm nào, chữ câm, nghe phân biệt, nối âm).

// ---------- Dữ liệu dựng sẵn ----------

// Mọi âm: { id, ipa, vi, spell, tip, examples, group }
const SOUNDS = FR_SOUND_GROUPS.flatMap(([group, , list], g) =>
  list.map(([id, ipa, vi, spell, tip, examples]) => ({ id, ipa, vi, spell, tip, examples, group: g }))
);
const soundById = new Map(SOUNDS.map((s) => [s.id, s]));
const partnersOf = (id) => new Set(SOUND_PARTNERS.filter((p) => p.includes(id)).flat());
const soundLabel = (s) => (s.id === "silent" ? "câm (không đọc)" : `/${s.ipa}/ ${s.vi}`);

// Câu hỏi "Âm nào?": mọi từ ví dụ của bảng âm.
const SOUND_ITEMS = SOUNDS.flatMap((s) => s.examples.map((ex) => ({ ...splitExample(ex), sound: s })));

// ---------- Nghe riêng từng âm ----------

// Nút phiên âm bấm để nghe âm đó (theo SOUND_SAY). fallback: từ đọc thay khi âm không có trong bảng.
function sayButton(ipa, cls, fallback) {
  if (ipa === "∅") return el("span", `${cls} silentIpa`, "∅");
  const [text, note] = SOUND_SAY[ipa] || (fallback ? [fallback, "trong từ"] : []);
  if (!text) return el("span", cls, `/${ipa}/`);
  const b = el("button", `${cls} sayBtn`, `/${ipa}/`);
  b.type = "button";
  b.title = note ? `Nghe âm /${ipa}/ (${note}: ${text})` : `Nghe âm /${ipa}/`;
  b.append(el("span", "sayIcon", "🔊"));
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    speak(text, b, 0.7);
  });
  return b;
}

// ---------- Tab: Bảng âm ----------

function exampleButton(text) {
  const { fr, vi } = splitExample(text);
  const b = el("button", "ghost exBtn");
  b.type = "button";
  const word = el("b");
  word.append(...markedNodes(fr));
  b.append(word, el("small", "", vi));
  b.addEventListener("click", () => speak(fr, b));
  return b;
}

function renderChart() {
  $("soundChart").replaceChildren(
    ...FR_SOUND_GROUPS.map(([group, note, list]) => {
      const section = el("section", "chartSection");
      section.append(el("h3", "", group), el("p", "hint", note));
      const grid = el("div", "soundGrid");
      list.forEach(([id]) => {
        const s = soundById.get(id);
        const card = el("article", "soundCard");
        const head = el("div", "soundHead");
        head.append(sayButton(s.id === "silent" ? "∅" : s.ipa, "soundIpa"), el("span", "soundVi", s.vi));
        const spell = el("p", "soundSpell");
        spell.append("Viết: ", el("b", "", s.spell));
        const box = el("div", "exButtons");
        s.examples.forEach((ex) => box.appendChild(exampleButton(ex)));
        card.append(head, spell, el("p", "soundTip", s.tip), box);
        grid.appendChild(card);
      });
      section.appendChild(grid);
      return section;
    })
  );
}

// ---------- Tab: Ghép vần ----------

function sylSpell(cons, vowel) {
  const [, , hard, soft] = cons;
  return (soft && SYL_SOFT.has(vowel[0]) ? soft : hard) + vowel[0];
}

function renderSyllables() {
  const head = el("tr");
  head.appendChild(el("th", "corner", "Phụ âm \\ Vần"));
  SYL_VOWELS.forEach(([v, ipa]) => {
    const th = el("th");
    th.append(el("b", "", v), sayButton(ipa, "ipa thSay"));
    head.appendChild(th);
  });
  const rows = SYL_CONSONANTS.map((cons) => {
    const tr = el("tr");
    const th = el("th", "rowHead");
    th.append(el("b", "", cons[0]), sayButton(cons[1], "ipa thSay"));
    tr.appendChild(th);
    SYL_VOWELS.forEach((v) => {
      const td = el("td");
      const syl = sylSpell(cons, v);
      const b = el("button", "sylCell", syl);
      b.type = "button";
      if (cons[3] && SYL_SOFT.has(v[0])) b.classList.add("changed");
      b.addEventListener("click", () => speak(syl, b, 0.75));
      td.appendChild(b);
      tr.appendChild(td);
    });
    return tr;
  });
  const thead = el("thead");
  thead.appendChild(head);
  const tbody = el("tbody");
  tbody.append(...rows);
  $("sylTable").replaceChildren(thead, tbody);
}

const sylQ = { syl: null, streak: 0, done: false };

function nextSyllable() {
  setFeedback($("sylFeedback"), "", true);
  const cons = pickRandom(SYL_CONSONANTS);
  const vowel = pickRandom(SYL_VOWELS);
  const answer = sylSpell(cons, vowel);
  let others;
  if ($("sylMode").value === "row") others = shuffle(SYL_VOWELS.filter((v) => v !== vowel)).slice(0, 3).map((v) => sylSpell(cons, v));
  else others = shuffle(SYL_CONSONANTS.filter((c) => c !== cons)).slice(0, 3).map((c) => sylSpell(c, vowel));
  Object.assign(sylQ, { syl: answer, done: false });
  renderOptions(
    $("sylOptions"),
    shuffle([answer, ...others]).map((s) => ({ label: s, correct: s === answer })),
    (ok) => {
      sylQ.done = true;
      sylQ.streak = ok ? sylQ.streak + 1 : 0;
      bumpStreak($("sylStreak"), $("sylStreakCount"), sylQ.streak);
      setFeedback($("sylFeedback"), [`${ok ? "✓ Đúng" : "Đáp án"}: `, el("b", "", answer), ` = ${cons[0]} + ${vowel[0]} `, ipaSpan(`${cons[1]}${vowel[1]}`)], ok);
      setTimeout(() => sylQ.syl === answer && sylQ.done && activeTab() === "syll" && nextSyllable(), ok ? 1300 : 2500);
    },
    "wordOpt"
  );
  speak(answer, $("sylPlay"), 0.75);
}

// ---------- Tab: Âm nào? ----------

const soundQ = { item: null, streak: 0, done: false };

function soundDistractors(sound) {
  const banned = partnersOf(sound.id);
  banned.add(sound.id);
  const pool = SOUNDS.filter((s) => !banned.has(s.id));
  const same = shuffle(pool.filter((s) => s.group === sound.group));
  const other = shuffle(pool.filter((s) => s.group !== sound.group));
  const picks = [];
  // Phần lớn đáp án nhiễu cùng nhóm (nguyên âm với nguyên âm…), thêm một đáp án khác nhóm.
  while (picks.length < 3 && (same.length || other.length)) {
    const fromSame = same.length && (picks.length < 2 || !other.length);
    picks.push(fromSame ? same.shift() : other.shift());
  }
  return picks;
}

function nextSoundQ() {
  setFeedback($("sqFeedback"), "", true);
  const item = pickFresh(SOUND_ITEMS, soundQ.item);
  Object.assign(soundQ, { item, done: false });
  $("sqWord").replaceChildren(...markedNodes(item.fr));
  const options = shuffle([item.sound, ...soundDistractors(item.sound)]);
  renderOptions(
    $("sqOptions"),
    options.map((s) => ({ label: [el("span", "ipa", s.id === "silent" ? "∅" : `/${s.ipa}/`), el("small", "", s.id === "silent" ? "câm" : s.vi)], correct: s === item.sound })),
    (ok) => {
      soundQ.done = true;
      soundQ.streak = ok ? soundQ.streak + 1 : 0;
      bumpStreak($("sqStreak"), $("sqStreakCount"), soundQ.streak);
      const part = item.fr.match(/\{(.+?)\}/)[1];
      setFeedback($("sqFeedback"), [`${ok ? "✓ Đúng" : "Đáp án"}: "${part}" trong `, el("b", "", plainFr(item.fr)), ` đọc ${soundLabel(item.sound)} · ${item.vi}`, ...(item.sound.id === "silent" ? [] : [" · nghe âm: ", sayButton(item.sound.ipa, "")])], ok);
      speak(item.fr);
      setTimeout(() => soundQ.item === item && soundQ.done && activeTab() === "sound" && nextSoundQ(), ok ? 1700 : 3200);
    },
    "soundOpt"
  );
}

// ---------- Tab: Chữ → cách đọc ----------

// Mọi dòng: { group, graph, when, ipa, vi, tip, examples, family }
const SPELL_ROWS = FR_SPELLING.flatMap(([group, , , rows]) =>
  rows.map(([graph, when, ipa, vi, tip, examples, family]) => ({ group, graph, when, ipa, vi, tip, examples, family: family || group }))
);
const SPELL_ITEMS = SPELL_ROWS.flatMap((row) => row.examples.map((ex) => ({ ...splitExample(ex), row })));
const spellIpa = (row) => (row.ipa === "∅" ? "∅" : `/${row.ipa}/`);
const spellState = { group: "all", query: "" };

function renderSpellFilter() {
  const groups = [["all", "Tất cả"], ...FR_SPELLING.map(([id, name]) => [id, name])];
  $("spFilter").replaceChildren(
    ...groups.map(([id, name]) => {
      const b = el("button", "chip", name);
      b.type = "button";
      b.classList.toggle("active", spellState.group === id);
      b.addEventListener("click", () => {
        spellState.group = id;
        renderSpellFilter();
        renderSpellTable();
      });
      return b;
    })
  );
}

function spellMatches(row) {
  const q = foldAccents(spellState.query.trim().toLowerCase().replace(/^-/, ""));
  if (!q) return true;
  // Khớp tên chữ ("eau", "-ent") hoặc phần tô màu trong ví dụ, không khớp chữ bất kỳ trong từ.
  const parts = row.examples.map((ex) => (ex.match(/\{(.+?)\}/) || [])[1] || "");
  return [row.graph, ...parts].some((t) => foldAccents(t.toLowerCase()).includes(q));
}

function renderSpellTable() {
  const sections = FR_SPELLING.filter(([id]) => spellState.group === "all" || spellState.group === id)
    .map(([id, name, note]) => {
      const rows = SPELL_ROWS.filter((r) => r.group === id && spellMatches(r));
      if (!rows.length) return null;
      const section = el("section", "chartSection");
      section.append(el("h3", "", name), el("p", "hint", note));
      const list = el("div", "spellList");
      const head = el("div", "spellRow spellHead");
      head.append(el("span", "", "Chữ"), el("span", "", "Khi nào"), el("span", "", "Đọc"), el("span", "", "Ví dụ"));
      list.appendChild(head);
      rows.forEach((r) => {
        const line = el("div", "spellRow");
        const sound = el("div", "spSound");
        sound.append(sayButton(r.ipa, "soundIpa", splitExample(r.examples[0]).fr), el("small", "", r.vi));
        const ex = el("div", "exButtons");
        r.examples.forEach((e) => ex.appendChild(exampleButton(e)));
        const when = el("div", "spWhen", r.when);
        if (r.tip) when.appendChild(el("small", "soundTip", r.tip));
        line.append(el("div", "spGraph", r.graph), when, sound, ex);
        list.appendChild(line);
      });
      section.appendChild(list);
      return section;
    })
    .filter(Boolean);
  $("spellTable").replaceChildren(...(sections.length ? sections : [el("p", "hint", "Không tìm thấy chữ nào khớp.")]));
}

// ---------- Tab: Đọc chữ ----------

const decodeQ = { item: null, streak: 0, done: false };

// Đáp án nhiễu: cách đọc khác của cùng "họ" chữ trước, rồi cùng nhóm, rồi bất kỳ. Không trùng IPA.
function decodeOptions(row) {
  const seen = new Set([row.ipa]);
  const picks = [row];
  const tiers = [
    SPELL_ROWS.filter((r) => r.family === row.family),
    SPELL_ROWS.filter((r) => r.group === row.group),
    SPELL_ROWS
  ];
  for (const tier of tiers) {
    for (const r of shuffle(tier)) {
      if (picks.length >= 4) break;
      if (seen.has(r.ipa)) continue;
      seen.add(r.ipa);
      picks.push(r);
    }
  }
  return shuffle(picks);
}

function nextDecode() {
  setFeedback($("dcFeedback"), "", true);
  const group = $("dcGroup").value;
  const pool = group === "all" ? SPELL_ITEMS : SPELL_ITEMS.filter((it) => it.row.group === group);
  const item = pickFresh(pool, decodeQ.item);
  Object.assign(decodeQ, { item, done: false });
  $("dcWord").replaceChildren(...markedNodes(item.fr));
  $("dcMeaning").textContent = item.vi;
  renderOptions(
    $("dcOptions"),
    decodeOptions(item.row).map((r) => ({
      label: r.ipa === "∅" ? [el("span", "ipa", "∅"), el("small", "", "câm")] : [el("span", "ipa", `/${r.ipa}/`), el("small", "", r.vi)],
      correct: r.ipa === item.row.ipa
    })),
    (ok) => {
      decodeQ.done = true;
      decodeQ.streak = ok ? decodeQ.streak + 1 : 0;
      bumpStreak($("dcStreak"), $("dcStreakCount"), decodeQ.streak);
      const { row } = item;
      const part = item.fr.match(/\{(.+?)\}/)[1];
      const said = row.ipa === "∅" ? "câm" : `${spellIpa(row)} ${row.vi}`;
      setFeedback($("dcFeedback"), [
        `${ok ? "✓ Đúng" : "Đáp án"}: "${part}" trong `, el("b", "", plainFr(item.fr)), ` đọc ${said}`, ...(row.ipa === "∅" ? [] : [" · nghe âm: ", sayButton(row.ipa, "", plainFr(item.fr))]), ". ",
        el("span", "ruleNote", `Quy tắc: ${row.graph} · ${row.when}.${row.tip ? ` ${row.tip}` : ""}`)
      ], ok);
      speak(item.fr);
      setTimeout(() => decodeQ.item === item && decodeQ.done && activeTab() === "decode" && nextDecode(), ok ? 2200 : 5500);
    },
    "soundOpt"
  );
}

// ---------- Tab: Chữ câm ----------

// "peti(t)|nhỏ" → { letters: [{ ch, silent }], word, meaning }
function parseSilent(text) {
  const { fr, vi } = splitExample(text);
  const letters = [];
  let inside = false;
  for (const ch of fr) {
    if (ch === "(") inside = true;
    else if (ch === ")") inside = false;
    else letters.push({ ch, silent: inside && ch !== " " });
  }
  return { letters, word: plainFr(fr), meaning: vi };
}
const SILENT_ITEMS = SILENT_WORDS.map(parseSilent);

const silentQ = { item: null, picks: new Set(), checked: false, streak: 0 };

function renderSilent() {
  const { item, picks, checked } = silentQ;
  $("slWord").replaceChildren(
    ...item.letters.map((l, i) => {
      if (l.ch === " ") return el("span", "slGap");
      const b = el("button", "slLetter", l.ch);
      b.type = "button";
      const picked = picks.has(i);
      if (picked) b.classList.add("picked");
      if (checked) {
        b.disabled = true;
        if (l.silent) b.classList.add(picked ? "silentOk" : "silentMissed");
        else if (picked) b.classList.add("wrongPick");
      }
      b.addEventListener("click", () => {
        if (silentQ.checked) return;
        if (picks.has(i)) picks.delete(i);
        else picks.add(i);
        renderSilent();
      });
      return b;
    })
  );
}

function nextSilent() {
  setFeedback($("slFeedback"), "", true);
  const item = pickFresh(SILENT_ITEMS, silentQ.item);
  Object.assign(silentQ, { item, picks: new Set(), checked: false });
  $("slMeaning").textContent = item.meaning;
  $("slCheck").textContent = "Kiểm tra";
  renderSilent();
}

function checkSilent() {
  if (!silentQ.item) return;
  if (silentQ.checked) return nextSilent();
  silentQ.checked = true;
  const { item, picks } = silentQ;
  const ok = item.letters.every((l, i) => l.silent === picks.has(i));
  silentQ.streak = ok ? silentQ.streak + 1 : 0;
  bumpStreak($("slStreak"), $("slStreakCount"), silentQ.streak);
  renderSilent();
  const silent = item.letters.filter((l) => l.silent).map((l) => l.ch);
  const what = silent.length ? `chữ câm: ${silent.join(", ")}` : "không có chữ câm, mọi chữ đều được đọc";
  setFeedback($("slFeedback"), `${ok ? "✓ Chính xác" : "✗ Chưa đúng"}: ${item.word} – ${what}.`, ok);
  $("slCheck").textContent = "Từ tiếp";
  speak(item.word);
}

// ---------- Tab: Nghe phân biệt ----------

const pairQ = { group: null, answer: 0, streak: 0, done: false };

function nextPair() {
  setFeedback($("mpFeedback"), "", true);
  const group = pickFresh(MINIMAL_PAIRS, pairQ.group);
  const [words, meanings, what] = group;
  const answer = Math.floor(Math.random() * words.length);
  Object.assign(pairQ, { group, answer, done: false });
  $("mpWhat").textContent = `Phân biệt: ${what}`;
  $("mpOptions").classList.toggle("three", words.length === 3);
  renderOptions(
    $("mpOptions"),
    words.map((w, i) => ({ label: [el("b", "", w), el("small", "", meanings[i])], correct: i === answer })),
    (ok) => {
      pairQ.done = true;
      pairQ.streak = ok ? pairQ.streak + 1 : 0;
      bumpStreak($("mpStreak"), $("mpStreakCount"), pairQ.streak);
      setFeedback($("mpFeedback"), [`${ok ? "✓ Đúng" : "Từ vừa đọc là"}: `, el("b", "", words[answer]), ` – ${meanings[answer]}`], ok);
      setTimeout(() => pairQ.group === group && pairQ.done && activeTab() === "pairs" && nextPair(), ok ? 1300 : 2500);
    },
    "wordOpt"
  );
  speak(words[answer], $("mpPlay"));
}

// ---------- Tab: Nối âm ----------

const LIAISON_CHOICES = [["z", "Nối âm /z/"], ["t", "Nối âm /t/"], ["n", "Nối âm /n/"], ["v", "Nối âm /v/"], ["", "Không nối"]];
const liaisonQ = { item: null, streak: 0, done: false };

function nextLiaison() {
  setFeedback($("liFeedback"), "", true);
  const item = pickFresh(LIAISON_ITEMS, liaisonQ.item);
  const [a, b, sound, meaning, why] = item;
  Object.assign(liaisonQ, { item, done: false });
  $("liPhrase").replaceChildren(document.createTextNode(a), el("span", "liaison ask", " ? "), document.createTextNode(b));
  $("liMeaning").textContent = meaning;
  renderOptions(
    $("liOptions"),
    LIAISON_CHOICES.map(([s, label]) => ({ label, correct: s === sound })),
    (ok) => {
      liaisonQ.done = true;
      liaisonQ.streak = ok ? liaisonQ.streak + 1 : 0;
      bumpStreak($("liStreak"), $("liStreakCount"), liaisonQ.streak);
      $("liPhrase").replaceChildren(document.createTextNode(a), el("span", sound ? "liaison" : "liaison none", sound ? `‿${sound}‿` : " | "), document.createTextNode(b));
      setFeedback($("liFeedback"), `${ok ? "✓ Đúng" : "✗ Chưa đúng"}: ${a} ${b} – ${why}`, ok);
      speak(`${a} ${b}`);
    },
    "meaningOpt"
  );
}

// ---------- Wiring ----------

function init() {
  renderChart();
  renderSyllables();
  renderSpellFilter();
  renderSpellTable();
  $("dcGroup").replaceChildren(
    el("option", "", "Tất cả"),
    ...FR_SPELLING.map(([id, name]) => {
      const o = el("option", "", name);
      o.value = id;
      return o;
    })
  );
  $("dcGroup").firstChild.value = "all";
  showSpeechWarning();

  bindTabs((name) => {
    if (name === "syll" && !sylQ.syl) nextSyllable();
    if (name === "sound" && !soundQ.item) nextSoundQ();
    if (name === "decode" && !decodeQ.item) nextDecode();
    if (name === "silent" && !silentQ.item) nextSilent();
    if (name === "pairs" && !pairQ.group) nextPair();
    if (name === "liaison" && !liaisonQ.item) nextLiaison();
  });

  $("sylNext").addEventListener("click", nextSyllable);
  $("sylMode").addEventListener("change", nextSyllable);
  $("sylPlay").addEventListener("click", () => sylQ.syl && speak(sylQ.syl, $("sylPlay"), 0.75));
  $("sqNext").addEventListener("click", nextSoundQ);
  $("dcNext").addEventListener("click", nextDecode);
  $("dcGroup").addEventListener("change", nextDecode);
  $("spSearch").addEventListener("input", (e) => {
    spellState.query = e.target.value;
    renderSpellTable();
  });
  $("slNext").addEventListener("click", nextSilent);
  $("slCheck").addEventListener("click", checkSilent);
  $("mpNext").addEventListener("click", nextPair);
  $("mpPlay").addEventListener("click", () => pairQ.group && speak(pairQ.group[0][pairQ.answer], $("mpPlay")));
  $("liNext").addEventListener("click", nextLiaison);

  document.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    const tab = activeTab();
    if ((tab === "sound" || tab === "decode") && /^[1-4]$/.test(e.key)) {
      e.preventDefault();
      $(tab === "sound" ? "sqOptions" : "dcOptions").children[Number(e.key) - 1]?.click();
    } else if (tab === "silent" && e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault();
      checkSilent();
    } else if (tab === "pairs" && e.key === " " && pairQ.group) {
      e.preventDefault();
      speak(pairQ.group[0][pairQ.answer], $("mpPlay"));
    }
  });
}

init();
