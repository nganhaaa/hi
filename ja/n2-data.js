// Mimikara Oboeru N2 · Từ vựng (耳から覚える 語彙トレーニング N2): table of contents.
// 14 units, words numbered 001–1160 in book order (index: tools/mimikara-n2-wordlist.txt).
// Each unit's words live in their own file ja/n2-uXX.js, which sets N2_WORDS[unitId].
// A unit without a file yet is shown as "đang soạn".
//
// Word: [kana, kanji ("" if usually written in kana), meaning, Hán Việt, type,
//        [collocations], example, Vietnamese of the example, related words (optional)]
//   type: "" danh từ · "s" danh từ + する · "1" | "2" | "3" động từ nhóm I/II/III (thể từ điển)
//         "i" / "na" tính từ · "adv" phó từ (cả liên từ)
//   Several senses: the meaning slot holds [[meaning, [collocations], [[example, Vietnamese], …]], …]
//   and the collocation / example slots are [] / "" / "".
//   Several examples for one sense: [[example, Vietnamese], …] in the example slot and "" after it.
//   Furigana markup 漢字[かんじ]; in examples {…} marks the word being learnt.
//   Related: ≒ gần nghĩa · ⇔ trái nghĩa · → liên quan.
// Examples are written for this app, except where the user supplied the book's own sentences.
const N2_UNITS = [
  { id: "n2-1", no: 1, from: 1, to: 100, title: "名詞 A", titleVi: "Danh từ A · Con người, đời sống, tiền bạc" },
  { id: "n2-2", no: 2, from: 101, to: 220, title: "動詞 A", titleVi: "Động từ A" },
  { id: "n2-3", no: 3, from: 221, to: 270, title: "形容詞 A", titleVi: "Tính từ A" },
  { id: "n2-4", no: 4, from: 271, to: 370, title: "名詞 B", titleVi: "Danh từ B" },
  { id: "n2-5", no: 5, from: 371, to: 460, title: "動詞 B", titleVi: "Động từ B · Động từ ghép" },
  { id: "n2-6", no: 6, from: 461, to: 510, title: "カタカナ A", titleVi: "Từ Katakana A" },
  { id: "n2-7", no: 7, from: 511, to: 580, title: "副詞 A", titleVi: "Phó từ A · Liên từ" },
  { id: "n2-8", no: 8, from: 581, to: 680, title: "名詞 C", titleVi: "Danh từ C" },
  { id: "n2-9", no: 9, from: 681, to: 790, title: "動詞 C", titleVi: "Động từ C" },
  { id: "n2-10", no: 10, from: 791, to: 840, title: "カタカナ B", titleVi: "Từ Katakana B" },
  { id: "n2-11", no: 11, from: 841, to: 890, title: "形容詞 B", titleVi: "Tính từ B" },
  { id: "n2-12", no: 12, from: 891, to: 990, title: "名詞 D", titleVi: "Danh từ D" },
  { id: "n2-13", no: 13, from: 991, to: 1090, title: "動詞 D", titleVi: "Động từ D" },
  { id: "n2-14", no: 14, from: 1091, to: 1160, title: "副詞 B", titleVi: "Phó từ B" }
];
const N2_WORDS = {};
