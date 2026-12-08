const ROWS = ["a", "k", "s", "t", "n", "h", "m", "y", "r", "w", "n-only"];

const BASE = {
  a: [
    ["a", "あ", "ア"],
    ["i", "い", "イ"],
    ["u", "う", "ウ"],
    ["e", "え", "エ"],
    ["o", "お", "オ"]
  ],
  k: [
    ["ka", "か", "カ"],
    ["ki", "き", "キ"],
    ["ku", "く", "ク"],
    ["ke", "け", "ケ"],
    ["ko", "こ", "コ"]
  ],
  s: [
    [["sa"], "さ", "サ"],
    [["shi", "si"], "し", "シ"],
    [["su"], "す", "ス"],
    [["se"], "せ", "セ"],
    [["so"], "そ", "ソ"]
  ],
  t: [
    [["ta"], "た", "タ"],
    [["chi", "ti"], "ち", "チ"],
    [["tsu", "tu"], "つ", "ツ"],
    [["te"], "て", "テ"],
    [["to"], "と", "ト"]
  ],
  n: [
    ["na", "な", "ナ"],
    ["ni", "に", "ニ"],
    ["nu", "ぬ", "ヌ"],
    ["ne", "ね", "ネ"],
    ["no", "の", "ノ"]
  ],
  h: [
    ["ha", "は", "ハ"],
    ["hi", "ひ", "ヒ"],
    [["fu", "hu"], "ふ", "フ"],
    ["he", "へ", "ヘ"],
    ["ho", "ほ", "ホ"]
  ],
  m: [
    ["ma", "ま", "マ"],
    ["mi", "み", "ミ"],
    ["mu", "む", "ム"],
    ["me", "め", "メ"],
    ["mo", "も", "モ"]
  ],
  y: [
    ["ya", "や", "ヤ"],
    ["yu", "ゆ", "ユ"],
    ["yo", "よ", "ヨ"]
  ],
  r: [
    ["ra", "ら", "ラ"],
    ["ri", "り", "リ"],
    ["ru", "る", "ル"],
    ["re", "れ", "レ"],
    ["ro", "ろ", "ロ"]
  ],
  w: [
    ["wa", "わ", "ワ"],
    [["wo", "o"], "を", "ヲ"]
  ],
  "n-only": [
    [["n", "nn"], "ん", "ン"]
  ]
};

const DAKUTEN = [
  ["ga", "が", "ガ", "k"],
  ["gi", "ぎ", "ギ", "k"],
  ["gu", "ぐ", "グ", "k"],
  ["ge", "げ", "ゲ", "k"],
  ["go", "ご", "ゴ", "k"],
  [["ji", "zi"], "じ", "ジ", "s"],
  ["za", "ざ", "ザ", "s"],
  ["zu", "ず", "ズ", "s"],
  ["ze", "ぜ", "ゼ", "s"],
  ["zo", "ぞ", "ゾ", "s"],
  [["da"], "だ", "ダ", "t"],
  [["de"], "で", "デ", "t"],
  [["do"], "ど", "ド", "t"],
  [["ji", "di"], "ぢ", "ヂ", "t"],
  [["zu", "du"], "づ", "ヅ", "t"],
  ["ba", "ば", "バ", "h"],
  ["bi", "び", "ビ", "h"],
  ["bu", "ぶ", "ブ", "h"],
  ["be", "べ", "ベ", "h"],
  ["bo", "ぼ", "ボ", "h"]
];

const HANDAKUTEN = [
  ["pa", "ぱ", "パ", "h"],
  ["pi", "ぴ", "ピ", "h"],
  ["pu", "ぷ", "プ", "h"],
  ["pe", "ぺ", "ペ", "h"],
  ["po", "ぽ", "ポ", "h"]
];

const SMALL = [
  [["xya", "lya"], "ゃ", "ャ", "y"],
  [["xyu", "lyu"], "ゅ", "ュ", "y"],
  [["xyo", "lyo"], "ょ", "ョ", "y"],
  [["xa", "la"], "ぁ", "ァ", "a"],
  [["xi", "li"], "ぃ", "ィ", "a"],
  [["xu", "lu"], "ぅ", "ゥ", "a"],
  [["xe", "le"], "ぇ", "ェ", "a"],
  [["xo", "lo"], "ぉ", "ォ", "a"]
];

const SOKUON = [
  [["xtsu", "ltsu", "xtu", "ltu"], "っ", "ッ", "t"]
];

// Words: "kana nghĩa" per line. Flags (dakuten, っ, small kana…) and romaji are derived
// automatically (see wordInfo / tokenizeKana), so only the spelling and meaning go here.
const WORD_LIST = `
さくら|hoa anh đào
ねこ|con mèo
いぬ|con chó
やま|núi
かわ|sông
うみ|biển
そら|bầu trời
あめ|mưa
はな|hoa
みず|nước
くるま|ô tô
つくえ|cái bàn
あたま|cái đầu
ともだち|bạn bè
なまえ|tên
かぞく|gia đình
でんわ|điện thoại
ごはん|cơm
ぱん|bánh mì
がっこう|trường học
きって|con tem
きっぷ|vé (tàu, xe)
ざっし|tạp chí
にっき|nhật ký
はっぱ|lá cây
いっぷん|1 phút
いっかい|tầng 1, 1 lần
みっつ|3 cái
よっつ|4 cái
むっつ|6 cái
やっつ|8 cái
ちょっと|một chút
まって|hãy đợi
もっと|hơn nữa
きっと|chắc chắn
ずっと|suốt, mãi
やっぱり|quả nhiên
いっしょ|cùng nhau
しゅっぱつ|xuất phát
けっこん|kết hôn
けっこう|khá, được rồi
せっけん|xà phòng
さっき|lúc nãy
まっすぐ|thẳng
あさって|ngày kia
おっと|chồng
はっきり|rõ ràng
いらっしゃい|xin mời vào
ろっぴゃく|600
はっぴゃく|800
しゅっちょう|đi công tác
おかあさん|mẹ
おばあさん|bà
おにいさん|anh trai
おじいさん|ông
おねえさん|chị gái
おとうさん|bố
おおきい|to, lớn
とおい|xa
とおり|đường phố
こおり|đá (nước đá)
おおさか|Osaka
くうき|không khí
すうがく|toán học
ゆうびん|bưu điện
ゆうめい|nổi tiếng
ふうとう|phong bì
せんせい|giáo viên
とけい|đồng hồ
えいが|phim
えいご|tiếng Anh
きれい|đẹp, sạch
ていねい|lịch sự
がくせい|học sinh
ありがとう|cảm ơn
おはよう|chào buổi sáng
こうえん|công viên
こうこう|trường cấp 3
どうぞ|xin mời
ひこうき|máy bay
おとうと|em trai
いもうと|em gái
ちいさい|nhỏ
いいえ|không
きょう|hôm nay
きしゃ|tàu hoả, nhà báo
しゃしん|ảnh
でんしゃ|tàu điện
じしょ|từ điển
いしゃ|bác sĩ
おちゃ|trà
ちゃわん|bát ăn cơm
きゃく|khách
ひゃく|100
さんびゃく|300
しゅくだい|bài tập về nhà
しゅみ|sở thích
じゅう|10
きゅう|9
ちゅうごく|Trung Quốc
ぎゅうにゅう|sữa
りょこう|du lịch
びょういん|bệnh viện
びよういん|tiệm làm tóc
としょかん|thư viện
べんきょう|học
りょうり|món ăn, nấu ăn
じょうず|giỏi
しょうがつ|Tết
きょうしつ|lớp học
ちょうど|vừa đúng
みょうじ|họ
じゅぎょう|giờ học
とうきょう|Tokyo
とり|con chim
さかな|con cá
うし|con bò
うま|con ngựa
ぶた|con lợn
ひつじ|con cừu
さる|con khỉ
うさぎ|con thỏ
くま|con gấu
ぞう|con voi
きつね|con cáo
かめ|con rùa
へび|con rắn
かえる|con ếch
むし|côn trùng
ねずみ|con chuột
にわとり|con gà
あひる|con vịt
とら|con hổ
くじら|cá voi
いるか|cá heo
たまご|trứng
にく|thịt
やさい|rau
くだもの|trái cây
りんご|quả táo
みかん|quả quýt
いちご|dâu tây
ぶどう|quả nho
すいか|dưa hấu
おにぎり|cơm nắm
すし|sushi
そば|mì soba
うどん|mì udon
みそしる|canh miso
おかし|bánh kẹo
しお|muối
さとう|đường
しょうゆ|xì dầu
こめ|gạo
とうふ|đậu phụ
おべんとう|cơm hộp
あさごはん|bữa sáng
ばんごはん|bữa tối
のみもの|đồ uống
たべもの|đồ ăn
みみ|tai
くち|miệng
あし|chân
ゆび|ngón tay
かお|khuôn mặt
おなか|bụng
せなか|lưng
くび|cổ
のど|họng
からだ|cơ thể
こころ|trái tim, tâm hồn
もり|rừng
いけ|cái ao
しま|hòn đảo
いし|hòn đá
すな|cát
つき|mặt trăng
ほし|ngôi sao
たいよう|mặt trời
くも|mây
かぜ|gió
ゆき|tuyết
かみなり|sấm sét
にじ|cầu vồng
なみ|sóng
はる|mùa xuân
なつ|mùa hè
あき|mùa thu
ふゆ|mùa đông
あさ|buổi sáng
ひる|buổi trưa
よる|buổi tối
ゆうがた|chiều tối
あした|ngày mai
きのう|hôm qua
まいにち|mỗi ngày
いま|bây giờ
じかん|thời gian
しゅうまつ|cuối tuần
ことし|năm nay
らいねん|năm sau
ちち|bố (của mình)
はは|mẹ (của mình)
あに|anh trai (của mình)
あね|chị gái (của mình)
こども|trẻ em
おとな|người lớn
あかちゃん|em bé
おとこのこ|bé trai
おんなのこ|bé gái
ひと|người
みんな|mọi người
わたし|tôi
あなた|bạn
かのじょ|cô ấy, bạn gái
いえ|ngôi nhà
へや|căn phòng
みせ|cửa hàng
えき|nhà ga
まち|thị trấn, phố
むら|ngôi làng
くに|đất nước
かいしゃ|công ty
ぎんこう|ngân hàng
じんじゃ|đền thần đạo
おてら|ngôi chùa
だいがく|đại học
しょくどう|nhà ăn
だいどころ|nhà bếp
にわ|khu vườn
みち|con đường
かさ|cái ô
かばん|cặp sách
くつ|giày
ぼうし|mũ
めがね|kính mắt
ほん|sách
えんぴつ|bút chì
かぎ|chìa khoá
さいふ|ví tiền
まど|cửa sổ
いす|cái ghế
ふとん|chăn nệm
でんき|điện, đèn
しんぶん|báo
てがみ|lá thư
おかね|tiền
ふく|quần áo
はさみ|cái kéo
はこ|cái hộp
かがみ|cái gương
まくら|cái gối
おもちゃ|đồ chơi
にんぎょう|búp bê
じてんしゃ|xe đạp
ふね|con thuyền
ちかてつ|tàu điện ngầm
たべる|ăn
のむ|uống
みる|xem, nhìn
きく|nghe
よむ|đọc
かく|viết
はなす|nói chuyện
いく|đi
くる|đến
ねる|ngủ
おきる|thức dậy
あるく|đi bộ
はしる|chạy
およぐ|bơi
あそぶ|chơi
うたう|hát
おどる|nhảy múa
かう|mua
まつ|chờ đợi
わかる|hiểu
わすれる|quên
おぼえる|ghi nhớ
あける|mở
しめる|đóng
つくる|làm, chế tạo
あらう|rửa
すわる|ngồi
たつ|đứng
わらう|cười
なく|khóc
あつい|nóng
さむい|lạnh (thời tiết)
つめたい|lạnh (khi chạm vào)
たかい|cao, đắt
やすい|rẻ
あたらしい|mới
ふるい|cũ
おいしい|ngon
たのしい|vui
かなしい|buồn
はやい|nhanh, sớm
おそい|chậm, muộn
ながい|dài
みじかい|ngắn
あかい|màu đỏ
あおい|màu xanh dương
しろい|màu trắng
くろい|màu đen
やさしい|hiền, dễ
むずかしい|khó
いそがしい|bận
かわいい|dễ thương
あまい|ngọt
からい|cay
げんき|khoẻ mạnh
しずか|yên tĩnh
にぎやか|náo nhiệt
すき|thích
きらい|ghét
さようなら|tạm biệt
すみません|xin lỗi, làm ơn
ごめんなさい|xin lỗi (thân mật)
おやすみ|chúc ngủ ngon
いただきます|mời mọi người ăn
ごちそうさま|cảm ơn vì bữa ăn
はじめまして|rất vui được gặp
おめでとう|chúc mừng
ただいま|tôi về rồi đây
おかえり|mừng bạn về nhà
いってきます|tôi đi đây
だいじょうぶ|không sao
ひとつ|1 cái
ふたつ|2 cái
いつつ|5 cái
ななつ|7 cái
ここのつ|9 cái
みぎ|bên phải
ひだり|bên trái
うえ|bên trên
した|bên dưới
まえ|phía trước
うしろ|phía sau
そと|bên ngoài
なか|bên trong
カメラ|máy ảnh
パン|bánh mì
テレビ|tivi
ラジオ|radio
ホテル|khách sạn
ナイフ|con dao
トマト|cà chua
ピアノ|đàn piano
バナナ|chuối
ズボン|quần dài
ネクタイ|cà vạt
バス|xe buýt
ケーキ|bánh ngọt
コーヒー|cà phê
ビール|bia
スーパー|siêu thị
ノート|vở
カード|thẻ
ゲーム|trò chơi
ボール|quả bóng
プール|bể bơi
メール|thư điện tử
テーブル|cái bàn
コート|áo khoác
タクシー|taxi
スポーツ|thể thao
セーター|áo len
スカート|váy
デパート|bách hoá
エレベーター|thang máy
カレー|cà ri
ラーメン|mì ramen
アイスクリーム|kem
チーズ|phô mai
ジュース|nước ép
ギター|đàn ghi-ta
ボールペン|bút bi
サッカー|bóng đá
クッキー|bánh quy
カップ|cái cốc
ベッド|giường
ロボット|rô-bốt
ポケット|túi áo
バッグ|túi xách
キャット|con mèo (cat)
チケット|vé
ネット|mạng internet
マッチ|que diêm
スリッパ|dép đi trong nhà
ヨット|thuyền buồm
シャツ|áo sơ mi
シャワー|vòi sen
ジャム|mứt
キャベツ|bắp cải
チョコレート|sô-cô-la
ジョギング|chạy bộ
ニュース|tin tức
メニュー|thực đơn
コンピューター|máy tính
パーティー|bữa tiệc
フォーク|cái nĩa
ファイル|tệp, tài liệu
カフェ|quán cà phê
チェック|kiểm tra
ソファー|ghế sofa
フィルム|cuộn phim
`.trim().split("\n").map((line) => {
  const [kana, meaning] = line.split("|");
  return wordInfo(kana, meaning);
});

function wordInfo(kana, meaning) {
  const has = (re) => re.test(kana);
  return {
    kana,
    meaning,
    script: /[\u30a1-\u30fa]/.test(kana) ? "katakana" : "hiragana",
    hasDakuten: has(/[がぎぐげござじずぜぞだぢづでどばびぶべぼガギグゲゴザジズゼゾダヂヅデドバビブベボ]/),
    hasHandakuten: has(/[ぱぴぷぺぽパピプペポ]/),
    hasSmall: has(/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/),
    hasSokuon: has(/[っッ]/)
  };
}

const WORDS = WORD_LIST;

const state = {
  scripts: new Set(["hiragana", "katakana"]),
  scope: "table",
  selectedRows: new Set(ROWS),
  selectedCharIds: new Set(),
  includeDakuten: true,
  includeHandakuten: true,
  includeSokuon: true,
  includeSmall: true,
  pools: {
    single: [],
    words: []
  },
  inputQuestion: null,
  chooseQuestion: null,
  flashQuestion: null,
  flashRevealed: false,
  inputStreak: 0
};

const refs = {
  scriptHiragana: document.getElementById("scriptHiragana"),
  scriptKatakana: document.getElementById("scriptKatakana"),
  scope: [...document.querySelectorAll("input[name='scope']")],
  rowPickerWrap: document.getElementById("rowPickerWrap"),
  rowPicker: document.getElementById("rowPicker"),
  customPickerWrap: document.getElementById("customPickerWrap"),
  customPicker: document.getElementById("customPicker"),
  toggleDakuten: document.getElementById("toggleDakuten"),
  toggleHandakuten: document.getElementById("toggleHandakuten"),
  toggleSokuon: document.getElementById("toggleSokuon"),
  toggleSmall: document.getElementById("toggleSmall"),
  poolStats: document.getElementById("poolStats"),
  tabs: [...document.querySelectorAll(".tab")],
  tabBodies: [...document.querySelectorAll(".tabBody")],
  inputModeType: document.getElementById("inputModeType"),
  inputNextBtn: document.getElementById("inputNextBtn"),
  inputPrompt: document.getElementById("inputPrompt"),
  inputForm: document.getElementById("inputForm"),
  inputAnswer: document.getElementById("inputAnswer"),
  inputRevealBtn: document.getElementById("inputRevealBtn"),
  inputFeedback: document.getElementById("inputFeedback"),
  inputStreak: document.getElementById("inputStreak"),
  inputStreakCount: document.getElementById("inputStreakCount"),
  chooseModeType: document.getElementById("chooseModeType"),
  chooseNextBtn: document.getElementById("chooseNextBtn"),
  choosePrompt: document.getElementById("choosePrompt"),
  chooseOptions: document.getElementById("chooseOptions"),
  chooseFeedback: document.getElementById("chooseFeedback"),
  flashModeType: document.getElementById("flashModeType"),
  flashNextBtn: document.getElementById("flashNextBtn"),
  flashCard: document.getElementById("flashCard"),
  flashFront: document.getElementById("flashFront"),
  flashBack: document.getElementById("flashBack"),
  chartScript: document.getElementById("chartScript"),
  chartShowRomaji: document.getElementById("chartShowRomaji"),
  chartHint: document.getElementById("chartHint"),
  chartBody: document.getElementById("chartBody"),
  typingTime: document.getElementById("typingTime"),
  typingWpm: document.getElementById("typingWpm"),
  typingCorrect: document.getElementById("typingCorrect"),
  typingWrong: document.getElementById("typingWrong"),
  typingBest: document.getElementById("typingBest"),
  typingStrip: document.getElementById("typingStrip"),
  typingInput: document.getElementById("typingInput"),
  typingRestart: document.getElementById("typingRestart"),
  typingResult: document.getElementById("typingResult"),
  writeChar: document.getElementById("writeChar"),
  writePrev: document.getElementById("writePrev"),
  writeNext: document.getElementById("writeNext"),
  writeRandom: document.getElementById("writeRandom"),
  writeMode: document.getElementById("writeMode"),
  writeSize: document.getElementById("writeSize"),
  writeEraser: document.getElementById("writeEraser"),
  writeUndo: document.getElementById("writeUndo"),
  writeClear: document.getElementById("writeClear"),
  writeBoard: document.getElementById("writeBoard"),
  writeGuide: document.getElementById("writeGuide"),
  writeCanvas: document.getElementById("writeCanvas"),
  writeRomaji: document.getElementById("writeRomaji"),
  writePeek: document.getElementById("writePeek"),
  writeHint: document.getElementById("writeHint"),
  writeGrade: document.getElementById("writeGrade"),
  writeResult: document.getElementById("writeResult"),
  writeTally: document.getElementById("writeTally")
};

// ---------- Alphabet chart ----------

const VOWELS = ["a", "i", "u", "e", "o"];

// Layout rows by hiragana; null = empty cell in the gojūon grid.
const CHART_BASIC = [
  ["a", ["あ", "い", "う", "え", "お"]],
  ["k", ["か", "き", "く", "け", "こ"]],
  ["s", ["さ", "し", "す", "せ", "そ"]],
  ["t", ["た", "ち", "つ", "て", "と"]],
  ["n", ["な", "に", "ぬ", "ね", "の"]],
  ["h", ["は", "ひ", "ふ", "へ", "ほ"]],
  ["m", ["ま", "み", "む", "め", "も"]],
  ["y", ["や", null, "ゆ", null, "よ"]],
  ["r", ["ら", "り", "る", "れ", "ろ"]],
  ["w", ["わ", null, null, null, "を"]],
  ["n", ["ん", null, null, null, null]]
];

const CHART_VOICED = [
  ["g", ["が", "ぎ", "ぐ", "げ", "ご"]],
  ["z", ["ざ", "じ", "ず", "ぜ", "ぞ"]],
  ["d", ["だ", "ぢ", "づ", "で", "ど"]],
  ["b", ["ば", "び", "ぶ", "べ", "ぼ"]],
  ["p", ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"]]
];

const YOON_BASES = [
  ["き", "ky"], ["し", "sh"], ["ち", "ch"], ["に", "ny"], ["ひ", "hy"],
  ["み", "my"], ["り", "ry"], ["ぎ", "gy"], ["じ", "j"], ["び", "by"], ["ぴ", "py"]
];

const CHART_YOON = YOON_BASES.map(([base, prefix]) => [
  prefix,
  [base + "ゃ", base + "ゅ", base + "ょ"],
  ["a", "u", "o"].map((v) => prefix + v)
]);

const toKatakana = (hira) => [...hira].map((ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60)).join("");

const HIRA_TO_ROMAJI = (() => {
  const map = new Map();
  const add = (raw) => map.set(raw[1], Array.isArray(raw[0]) ? raw[0][0] : raw[0]);
  Object.values(BASE).flat().forEach(add);
  [...DAKUTEN, ...HANDAKUTEN, ...SMALL, ...SOKUON].forEach(add);
  return map;
})();

// Sokuon (っ) and chōon (long vowels): rule notes, example words, minimal pairs.
// Words: [kana, romaji, nghĩa]. Katakana words use their own list since long vowels are written ー.
const CHART_EXTRAS = [
  {
    title: "Âm ngắt (Sokuon) っ ッ",
    rules: [
      "Chữ っ / ッ nhỏ không có âm riêng: nó gấp đôi phụ âm của chữ đứng sau và tạo một nhịp ngắt ngắn (như dừng hơi một chút).",
      "Romaji: viết đôi phụ âm, ví dụ きって → kitte, いっぷん → ippun. Trước ch viết tch: まっちゃ → matcha.",
      "Không đứng trước nguyên âm hay ん. Một nhịp っ dài bằng một chữ, nên きて (2 nhịp) khác hẳn きって (3 nhịp)."
    ],
    hira: [
      ["きって", "kitte", "con tem"],
      ["がっこう", "gakkō", "trường học"],
      ["ざっし", "zasshi", "tạp chí"],
      ["いっぷん", "ippun", "1 phút"],
      ["まっちゃ", "matcha", "trà xanh"],
      ["ちょっと", "chotto", "một chút"]
    ],
    kata: [
      ["カップ", "kappu", "cái cốc"],
      ["ベッド", "beddo", "giường"],
      ["ロボット", "robotto", "rô-bốt"],
      ["サッカー", "sakkā", "bóng đá"],
      ["クッキー", "kukkī", "bánh quy"],
      ["ポケット", "poketto", "túi áo"]
    ],
    pairs: [
      [["きて", "kite", "hãy đến"], ["きって", "kitte", "con tem"]],
      [["さか", "saka", "con dốc"], ["さっか", "sakka", "nhà văn"]],
      [["おと", "oto", "âm thanh"], ["おっと", "otto", "chồng"]]
    ]
  },
  {
    title: "Trường âm (Chōon) ー",
    rules: [
      "Trường âm là nguyên âm kéo dài gấp đôi (2 nhịp). Đọc ngắn hay dài sai là thành từ khác.",
      "Hiragana thêm một nguyên âm: hàng a + あ, hàng i + い, hàng u + う, hàng e + い (đôi khi え), hàng o + う (đôi khi お). Lưu ý えい, おう thường đọc là ee, oo.",
      "Katakana dùng dấu gạch ー (viết dọc thì là gạch đứng): コーヒー, ケーキ. Romaji ghi bằng dấu ngang (ā) hoặc đôi nguyên âm (kōhī = koohii)."
    ],
    hira: [
      ["おかあさん", "okāsan", "mẹ"],
      ["おにいさん", "onīsan", "anh trai"],
      ["くうき", "kūki", "không khí"],
      ["おねえさん", "onēsan", "chị gái"],
      ["せんせい", "sensei", "giáo viên"],
      ["おとうさん", "otōsan", "bố"],
      ["おおきい", "ōkii", "to, lớn"]
    ],
    kata: [
      ["カード", "kādo", "thẻ"],
      ["ビール", "bīru", "bia"],
      ["スーパー", "sūpā", "siêu thị"],
      ["ケーキ", "kēki", "bánh ngọt"],
      ["ノート", "nōto", "vở"],
      ["コーヒー", "kōhī", "cà phê"]
    ],
    pairs: [
      [["おばさん", "obasan", "cô, dì"], ["おばあさん", "obāsan", "bà"]],
      [["おじさん", "ojisan", "chú, bác"], ["おじいさん", "ojīsan", "ông"]],
      [["ゆき", "yuki", "tuyết"], ["ゆうき", "yūki", "dũng khí"]],
      [["ここ", "koko", "chỗ này"], ["こうこう", "kōkō", "trường cấp 3"]]
    ]
  }
];

const chartState = { script: "hiragana", showRomaji: true };
const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";

function makeKanaCell(hira, romaji) {
  if (!hira) {
    const empty = document.createElement("div");
    empty.className = "kanaCell empty";
    empty.setAttribute("aria-hidden", "true");
    return empty;
  }

  const kata = toKatakana(hira);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "kanaCell";

  const kana = document.createElement("span");
  kana.className = "kana";
  if (chartState.script === "hiragana") kana.textContent = hira;
  else if (chartState.script === "katakana") kana.textContent = kata;
  else {
    kana.textContent = hira;
    const alt = document.createElement("span");
    alt.className = "alt";
    alt.textContent = kata;
    kana.appendChild(alt);
  }

  const ro = document.createElement("span");
  ro.className = "romaji";
  ro.textContent = romaji;

  btn.append(kana, ro);
  btn.setAttribute("aria-label", `${hira} ${kata} ${romaji}`);
  btn.addEventListener("click", () => speakKana(hira, btn));
  return btn;
}

function makeChartSection(title, rows, { cols = 5, header = VOWELS, romajiFor } = {}) {
  const section = document.createElement("div");
  section.className = "chartSection";
  const h = document.createElement("h3");
  h.textContent = title;
  section.appendChild(h);

  const grid = document.createElement("div");
  grid.className = "kanaGrid";
  grid.style.setProperty("--cols", cols);

  grid.appendChild(document.createElement("span"));
  header.forEach((label) => {
    const axis = document.createElement("span");
    axis.className = "axis";
    axis.textContent = label;
    grid.appendChild(axis);
  });

  rows.forEach((row) => {
    const axis = document.createElement("span");
    axis.className = "axis";
    axis.textContent = row[0];
    grid.appendChild(axis);
    row[1].forEach((hira, i) => grid.appendChild(makeKanaCell(hira, romajiFor(row, hira, i))));
  });

  section.appendChild(grid);
  return section;
}

function makeWordCell([kana, romaji, meaning]) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "kanaCell wordCell";
  const k = document.createElement("span");
  k.className = "kana";
  k.textContent = kana;
  const ro = document.createElement("span");
  ro.className = "romaji";
  ro.textContent = romaji;
  const vi = document.createElement("span");
  vi.className = "meaning";
  vi.textContent = meaning;
  btn.append(k, ro, vi);
  btn.setAttribute("aria-label", `${kana} ${romaji} ${meaning}`);
  btn.addEventListener("click", () => speakKana(kana, btn));
  return btn;
}

function makeExtraSection(extra) {
  const section = document.createElement("div");
  section.className = "chartSection chartExtra";
  const h = document.createElement("h3");
  h.textContent = extra.title;
  const rules = document.createElement("ul");
  rules.className = "chartRules";
  extra.rules.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    rules.appendChild(li);
  });
  section.append(h, rules);

  const words = [];
  if (chartState.script !== "katakana") words.push(...extra.hira);
  if (chartState.script !== "hiragana") words.push(...extra.kata);
  const grid = document.createElement("div");
  grid.className = "wordGrid";
  words.forEach((w) => grid.appendChild(makeWordCell(w)));
  section.appendChild(grid);

  const pairTitle = document.createElement("h4");
  pairTitle.textContent = "Cặp từ dễ nhầm (bấm để nghe so sánh)";
  const pairs = document.createElement("div");
  pairs.className = "pairGrid";
  extra.pairs.forEach(([a, b]) => {
    const row = document.createElement("div");
    row.className = "pairRow";
    const vs = document.createElement("span");
    vs.className = "pairVs";
    vs.textContent = "≠";
    row.append(makeWordCell(a), vs, makeWordCell(b));
    pairs.appendChild(row);
  });
  section.append(pairTitle, pairs);
  return section;
}

function renderChart() {
  const lookup = (_row, hira) => (hira ? HIRA_TO_ROMAJI.get(hira) : "");
  refs.chartBody.replaceChildren(
    makeChartSection("Âm cơ bản (Gojūon)", CHART_BASIC, { romajiFor: lookup }),
    makeChartSection("Âm đục (Dakuten) & âm bán đục (Handakuten)", CHART_VOICED, { romajiFor: lookup }),
    makeChartSection("Âm ghép (Yōon)", CHART_YOON, {
      cols: 3,
      header: ["ya", "yu", "yo"],
      romajiFor: (row, _hira, i) => row[2][i]
    }),
    ...CHART_EXTRAS.map(makeExtraSection)
  );
  refs.chartBody.classList.toggle("hideRomaji", !chartState.showRomaji);
}

let jaVoice = null;
function pickJaVoice() {
  if (!canSpeak) return;
  jaVoice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("ja")) || null;
}

function speakKana(hira, btn) {
  if (!canSpeak) return;
  if (!jaVoice) pickJaVoice();
  // っ alone has no sound; read its name instead.
  const text = hira === "っ" ? "ちいさいつ" : hira;
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  if (jaVoice) utter.voice = jaVoice;
  utter.rate = 0.8;
  if (btn) {
    btn.classList.add("playing");
    utter.onend = utter.onerror = () => btn.classList.remove("playing");
  }
  speechSynthesis.speak(utter);
}

function bindChart() {
  [...refs.chartScript.querySelectorAll("button")].forEach((btn) => {
    btn.addEventListener("click", () => {
      chartState.script = btn.dataset.script;
      [...refs.chartScript.children].forEach((b) => b.classList.toggle("active", b === btn));
      renderChart();
    });
  });
  refs.chartShowRomaji.addEventListener("change", () => {
    chartState.showRomaji = refs.chartShowRomaji.checked;
    refs.chartBody.classList.toggle("hideRomaji", !chartState.showRomaji);
  });
  if (canSpeak) {
    pickJaVoice();
    speechSynthesis.addEventListener?.("voiceschanged", pickJaVoice);
  } else {
    refs.chartHint.textContent = "Trình duyệt không hỗ trợ đọc phát âm.";
  }
  renderChart();
}

function toEntry(raw, row, script) {
  const answers = Array.isArray(raw[0]) ? raw[0] : [raw[0]];
  const kana = script === "hiragana" ? raw[1] : raw[2];
  return {
    id: `${script}-${kana}`,
    script,
    row,
    kana,
    answers
  };
}

function makeAllEntries() {
  const all = [];

  for (const row of Object.keys(BASE)) {
    for (const item of BASE[row]) {
      all.push(toEntry(item, row, "hiragana"));
      all.push(toEntry(item, row, "katakana"));
    }
  }

  for (const item of DAKUTEN) {
    all.push(toEntry(item, item[3], "hiragana"));
    all.push(toEntry(item, item[3], "katakana"));
  }

  for (const item of HANDAKUTEN) {
    all.push(toEntry(item, item[3], "hiragana"));
    all.push(toEntry(item, item[3], "katakana"));
  }

  for (const item of SMALL) {
    all.push(toEntry(item, item[3], "hiragana"));
    all.push(toEntry(item, item[3], "katakana"));
  }

  for (const item of SOKUON) {
    all.push(toEntry(item, item[3], "hiragana"));
    all.push(toEntry(item, item[3], "katakana"));
  }

  return all;
}

const ALL_ENTRIES = makeAllEntries();

function sanitizeRomaji(text) {
  return text
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[\u30fc\u2010-\u2015\u2212]/g, "-");
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickN(list, n) {
  const cloned = [...list];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned.slice(0, n);
}

function buildRowPicker() {
  refs.rowPicker.innerHTML = "";
  for (const row of ROWS) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = row;
    input.checked = true;
    input.addEventListener("change", () => {
      if (input.checked) {
        state.selectedRows.add(row);
      } else {
        state.selectedRows.delete(row);
      }
      refreshPools();
    });
    label.appendChild(input);
    label.append(` ${row}`);
    refs.rowPicker.appendChild(label);
  }
}

function buildCustomPickerOptions() {
  refs.customPicker.innerHTML = "";

  const scriptFiltered = ALL_ENTRIES.filter((entry) => state.scripts.has(entry.script));

  const advancedFiltered = scriptFiltered.filter((entry) => {
    const isDakuten = DAKUTEN.some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);
    const isHandakuten = HANDAKUTEN.some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);
    const isSmall = SMALL.some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);
    const isSokuon = SOKUON.some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);

    if (!state.includeDakuten && isDakuten) return false;
    if (!state.includeHandakuten && isHandakuten) return false;
    if (!state.includeSmall && isSmall) return false;
    if (!state.includeSokuon && isSokuon) return false;
    return true;
  });

  for (const entry of advancedFiltered) {
    const option = document.createElement("option");
    option.value = entry.id;
    option.textContent = `${entry.kana} (${entry.answers[0]}) - ${entry.script}`;
    option.selected = state.selectedCharIds.has(entry.id);
    refs.customPicker.appendChild(option);
  }
}

function isInBase(entry) {
  return Object.values(BASE).flat().some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);
}

function matchesAdvanced(entry) {
  const matchIn = (group) => group.some((it) => (entry.script === "hiragana" ? it[1] : it[2]) === entry.kana);
  const isDakuten = matchIn(DAKUTEN);
  const isHandakuten = matchIn(HANDAKUTEN);
  const isSmall = matchIn(SMALL);
  const isSokuon = matchIn(SOKUON);

  if (!state.includeDakuten && isDakuten) return false;
  if (!state.includeHandakuten && isHandakuten) return false;
  if (!state.includeSmall && isSmall) return false;
  if (!state.includeSokuon && isSokuon) return false;

  return true;
}

function buildSinglePool() {
  let pool = ALL_ENTRIES.filter((entry) => state.scripts.has(entry.script) && matchesAdvanced(entry));

  if (state.scope === "table") {
    return pool;
  }

  if (state.scope === "row") {
    pool = pool.filter((entry) => state.selectedRows.has(entry.row));
    return pool;
  }

  pool = pool.filter((entry) => state.selectedCharIds.has(entry.id));
  return pool;
}

function buildWordPool() {
  // In row / custom scope, a word only qualifies if every kana in it is in the
  // currently allowed single-character pool (the long-vowel mark ー is always allowed).
  const restrictToChars = state.scope !== "table";
  const allowedKana = new Set(state.pools.single.map((entry) => entry.kana));

  return WORDS.filter((word) => {
    if (restrictToChars && ![...word.kana].every((ch) => ch === "ー" || allowedKana.has(ch))) return false;
    if (!state.scripts.has(word.script)) return false;
    if (!state.includeDakuten && word.hasDakuten) return false;
    if (!state.includeHandakuten && word.hasHandakuten) return false;
    if (!state.includeSmall && word.hasSmall) return false;
    if (!state.includeSokuon && word.hasSokuon) return false;
    return true;
  });
}

function updateStats() {
  refs.poolStats.textContent = `Chữ khả dụng: ${state.pools.single.length} | Từ khả dụng: ${state.pools.words.length}`;
}

function ensureSelections() {
  if (state.scope !== "custom") return;
  const optionValues = new Set([...refs.customPicker.options].map((opt) => opt.value));
  state.selectedCharIds = new Set([...state.selectedCharIds].filter((id) => optionValues.has(id)));
}

function refreshPools({ rebuildPicker = true } = {}) {
  if (rebuildPicker) buildCustomPickerOptions();
  ensureSelections();
  state.pools.single = buildSinglePool();
  state.pools.words = buildWordPool();
  updateStats();
  syncWriteChars();
  renderCurrentTabQuestion();
}

function getPoolForMode(mode) {
  if (mode === "single") return { type: "single", pool: state.pools.single };
  if (mode === "word") return { type: "word", pool: state.pools.words };
  const canSingle = state.pools.single.length > 0;
  const canWord = state.pools.words.length > 0;
  if (!canSingle && !canWord) return { type: "none", pool: [] };
  if (!canSingle) return { type: "word", pool: state.pools.words };
  if (!canWord) return { type: "single", pool: state.pools.single };
  return Math.random() > 0.5
    ? { type: "single", pool: state.pools.single }
    : { type: "word", pool: state.pools.words };
}

function setFeedback(node, msg, ok) {
  node.textContent = msg;
  node.classList.remove("ok", "bad");
  if (!msg) return;
  node.classList.add(ok ? "ok" : "bad");
}

// After a correct word answer the question stays on screen for INPUT_PAUSE_MS
// (meaning shown, word read aloud) before the next one appears.
const INPUT_PAUSE_MS = 2000;
let inputAdvanceTimer = null;

function cancelInputAdvance() {
  clearTimeout(inputAdvanceTimer);
  inputAdvanceTimer = null;
  refs.inputPrompt.classList.remove("solved");
  refs.inputAnswer.classList.remove("ok");
}

function nextInputQuestion() {
  cancelInputAdvance();
  const mode = refs.inputModeType.value;
  const picked = getPoolForMode(mode);

  if (picked.type === "none" || picked.pool.length === 0) {
    state.inputQuestion = null;
    refs.inputPrompt.textContent = "Không có dữ liệu theo bộ lọc";
    setFeedback(refs.inputFeedback, "Hãy nới bộ lọc để có câu hỏi.", false);
    return;
  }

  // Never show the same kana twice in a row (when there is anything else to show).
  const lastKana = state.inputQuestion?.display;
  const fresh = picked.pool.filter((item) => item.kana !== lastKana);
  let q = fresh.length ? pickRandom(fresh) : null;
  if (!q && mode === "mixed") {
    // Current pool only holds the last item; try the other pool.
    const other = picked.type === "single" ? state.pools.words : state.pools.single;
    const otherFresh = other.filter((item) => item.kana !== lastKana);
    if (otherFresh.length) {
      q = pickRandom(otherFresh);
      picked.type = picked.type === "single" ? "word" : "single";
    }
  }
  if (!q) q = pickRandom(picked.pool);
  state.inputQuestion = picked.type === "single"
    ? { type: "single", display: q.kana, answers: q.answers, revealed: false }
    : { type: "word", display: q.kana, answers: q.answers, tokens: q.tokens, meaning: q.meaning, revealed: false };

  refs.inputPrompt.textContent = state.inputQuestion.display;
  refs.inputAnswer.value = "";
  setFeedback(refs.inputFeedback, "", true);
}

function setInputStreak(value) {
  const increased = value > state.inputStreak;
  state.inputStreak = value;
  refs.inputStreakCount.textContent = value;
  refs.inputStreak.classList.toggle("hot", value > 0);
  refs.inputStreak.classList.remove("bump");
  if (increased) {
    void refs.inputStreak.offsetWidth; // restart animation
    refs.inputStreak.classList.add("bump");
  }
}

function submitInputAnswer(event) {
  event.preventDefault();
  if (!state.inputQuestion) return;
  // Enter during the pause skips straight to the next question.
  if (inputAdvanceTimer) {
    nextInputQuestion();
    return;
  }

  const user = sanitizeRomaji(refs.inputAnswer.value);
  const valid = state.inputQuestion.answers.map(sanitizeRomaji);
  const ok = valid.includes(user) || (state.inputQuestion.tokens && matchWordRomaji(state.inputQuestion.tokens, user));

  if (ok) {
    const q = state.inputQuestion;
    if (!q.revealed) setInputStreak(state.inputStreak + 1);
    // Single kana: move on immediately, as before. Words pause to show meaning + audio.
    if (q.type === "single") {
      nextInputQuestion();
      setFeedback(refs.inputFeedback, "Đúng rồi!", true);
      return;
    }
    setFeedback(refs.inputFeedback, `Đúng rồi! ${q.display} = ${q.answers[0]} · ${q.meaning}`, true);
    refs.inputPrompt.classList.add("solved");
    refs.inputAnswer.classList.add("ok");
    speakKana(q.display);
    inputAdvanceTimer = setTimeout(() => {
      nextInputQuestion();
      refs.inputAnswer.focus();
    }, INPUT_PAUSE_MS);
  } else {
    setInputStreak(0);
    setFeedback(refs.inputFeedback, "Chưa đúng. Thử lại hoặc bấm Ra đáp án.", false);
    refs.inputAnswer.focus();
    refs.inputAnswer.select();
  }
}

function revealInputAnswer() {
  if (!state.inputQuestion || inputAdvanceTimer) return;
  state.inputQuestion.revealed = true;
  setInputStreak(0);
  const answerText = state.inputQuestion.answers.join(" / ");
  setFeedback(refs.inputFeedback, `Đáp án: ${answerText}`, true);
  refs.inputAnswer.value = state.inputQuestion.answers[0];
  refs.inputAnswer.focus();
  refs.inputAnswer.select();
}

function nextChooseQuestion() {
  const mode = refs.chooseModeType.value;
  const picked = getPoolForMode(mode);

  const showNotEnough = () => {
    state.chooseQuestion = null;
    refs.choosePrompt.textContent = "Không đủ dữ liệu";
    refs.chooseOptions.innerHTML = "";
    setFeedback(refs.chooseFeedback, "Cần ít nhất 4 mục để tạo trắc nghiệm.", false);
  };

  if (picked.type === "none" || picked.pool.length < 4) {
    showNotEnough();
    return;
  }

  // Distractors must not share any romaji with the correct answer (e.g. じ/ぢ "ji", ぱん/パン "pan"),
  // and must not duplicate each other's kana.
  const correct = pickRandom(picked.pool);
  const correctAnswers = new Set(correct.answers.map(sanitizeRomaji));
  const seenKana = new Set([correct.kana]);
  const candidates = pickN(picked.pool, picked.pool.length).filter((item) => {
    if (item === correct || seenKana.has(item.kana)) return false;
    if (item.answers.some((a) => correctAnswers.has(sanitizeRomaji(a)))) return false;
    seenKana.add(item.kana);
    return true;
  });

  if (candidates.length < 3) {
    showNotEnough();
    return;
  }

  const options = pickN(candidates, 3).concat(correct);
  const shuffled = pickN(options, options.length);

  state.chooseQuestion = {
    type: picked.type,
    prompt: correct.answers[0],
    options: shuffled.map((item) => ({
      label: picked.type === "single" ? item.kana : item.kana,
      isCorrect: item === correct
    }))
  };

  refs.choosePrompt.textContent = state.chooseQuestion.prompt;
  refs.chooseOptions.innerHTML = "";

  state.chooseQuestion.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `optionBtn ${state.chooseQuestion.type === "word" ? "word" : ""}`;
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      if (opt.isCorrect) {
        nextChooseQuestion();
        if (state.chooseQuestion) setFeedback(refs.chooseFeedback, "Chính xác!", true);
      } else {
        [...refs.chooseOptions.children].forEach((choiceBtn) => {
          choiceBtn.classList.remove("optionBtnWrong");
        });
        btn.classList.add("optionBtnWrong");
        setFeedback(refs.chooseFeedback, "Sai rồi, thử lại.", false);
      }
    });
    refs.chooseOptions.appendChild(btn);
  });

  setFeedback(refs.chooseFeedback, "", true);
}

function nextFlashQuestion() {
  const mode = refs.flashModeType.value;
  const picked = getPoolForMode(mode);

  if (picked.type === "none" || picked.pool.length === 0) {
    state.flashQuestion = null;
    refs.flashFront.textContent = "Không có dữ liệu";
    refs.flashBack.textContent = "Hãy nới bộ lọc";
    refs.flashBack.classList.add("hidden");
    return;
  }

  const card = pickRandom(picked.pool);
  state.flashQuestion = picked.type === "single"
    ? { front: card.kana, back: card.answers.join(" / ") }
    : { front: card.kana, back: `${card.answers[0]} · ${card.meaning}` };

  state.flashRevealed = false;
  refs.flashFront.textContent = state.flashQuestion.front;
  refs.flashBack.textContent = state.flashQuestion.back;
  refs.flashBack.classList.add("hidden");
}

function flipFlashCard() {
  if (!state.flashQuestion) return;
  state.flashRevealed = !state.flashRevealed;
  refs.flashBack.classList.toggle("hidden", !state.flashRevealed);
  // Read the card aloud when it is turned to the answer side.
  if (state.flashRevealed) speakKana(state.flashQuestion.front);
}

// ---------- Typing test ----------

const TYPING_WORDS = (
  "さくら ねこ いぬ やま かわ うみ そら あめ ゆき はな みず ひと くち みみ あし あたま かお こころ " +
  "ともだち せんせい がっこう でんしゃ くるま じてんしゃ ほん えんぴつ つくえ いす まど いえ へや まち " +
  "くに にほん ことば なまえ じかん きょう あした きのう あさ ひる よる なつ ふゆ はる あき たべもの " +
  "のみもの ごはん さかな にく やさい くだもの りんご みかん おちゃ ぎゅうにゅう しゃしん りょこう " +
  "びょういん おかね かいもの しごと べんきょう しゅくだい おんがく えいが うた げんき ありがとう " +
  "すみません おはよう さようなら いただきます かぞく おかあさん おとうさん こども あかちゃん きっぷ " +
  "ざっし きって はっぱ にっき ちいさい おおきい あたらしい たのしい おいしい かわいい しずか にぎやか " +
  "ひこうき ちかてつ てんき でんわ ふね とけい めがね かばん くつ ぼうし つめたい あつい さむい " +
  "ほんや きんようび おんな ぱんや きゃく ちょっと"
).split(" ");

// Hiragana words from WORDS join the typing list (duplicates removed).
TYPING_WORDS.push(...WORDS.filter((w) => w.script === "hiragana" && !TYPING_WORDS.includes(w.kana)).map((w) => w.kana));

const TYPING_DURATION = 60;

const SYLLABLES = (() => {
  const map = new Map();
  const add = (raw) => map.set(raw[1], Array.isArray(raw[0]) ? raw[0] : [raw[0]]);
  Object.values(BASE).flat().forEach(add);
  [...DAKUTEN, ...HANDAKUTEN, ...SMALL, ...SOKUON].forEach(add);
  return map;
})();

const YOON_PREFIX = {
  き: ["ky"], し: ["sh", "sy"], ち: ["ch", "ty", "cy"], に: ["ny"], ひ: ["hy"], み: ["my"],
  り: ["ry"], ぎ: ["gy"], じ: ["j", "zy", "jy"], ぢ: ["dy", "j"], び: ["by"], ぴ: ["py"]
};
const YOON_VOWEL = { ゃ: "a", ゅ: "u", ょ: "o" };

// Turns a hiragana word into tokens; each token is the list of accepted romaji spellings.
// Katakana combos for foreign sounds (written here in hiragana): ティ, ファ, チェ…
const EXT_COMBOS = {
  ふぁ: ["fa"], ふぃ: ["fi"], ふぇ: ["fe"], ふぉ: ["fo"],
  てぃ: ["ti", "thi"], でぃ: ["di", "dhi"], とぅ: ["tu", "twu"], どぅ: ["du", "dwu"],
  ちぇ: ["che", "tye"], しぇ: ["she", "sye"], じぇ: ["je", "zye", "jye"],
  うぃ: ["wi"], うぇ: ["we"], うぉ: ["wo"]
};

const toHiragana = (text) =>
  [...text].map((ch) => {
    const code = ch.charCodeAt(0);
    return code >= 0x30a1 && code <= 0x30f6 ? String.fromCharCode(code - 0x60) : ch;
  }).join("");

// Accepts hiragana or katakana (ー = lengthen the previous vowel: "aa" or "-").
function tokenizeKana(word) {
  const chars = [...toHiragana(word)];
  const tokens = [];
  let sokuon = false;

  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const next = chars[i + 1];
    let alts;

    if (ch === "ー") {
      const prev = tokens[tokens.length - 1];
      const vowel = prev && !prev.nasal ? prev.alts[0].slice(-1) : "";
      tokens.push({ alts: /[aeiou]/.test(vowel) ? [vowel, "-"] : ["-"] });
      continue;
    }

    if (EXT_COMBOS[ch + next]) {
      alts = [...EXT_COMBOS[ch + next]];
      for (const a of SYLLABLES.get(ch)) for (const s of SYLLABLES.get(next)) alts.push(a + s);
      i += 1;
    } else if (YOON_PREFIX[ch] && YOON_VOWEL[next]) {
      alts = YOON_PREFIX[ch].map((p) => p + YOON_VOWEL[next]);
      for (const a of SYLLABLES.get(ch)) for (const s of SYLLABLES.get(next)) alts.push(a + s);
      i += 1;
    } else if (ch === "っ") {
      sokuon = true;
      continue;
    } else if (ch === "ん") {
      tokens.push({ nasal: true, alts: [] });
      continue;
    } else {
      alts = SYLLABLES.get(ch) || [ch];
    }

    if (sokuon) {
      const doubled = alts.flatMap((a) => {
        if (/^[aeiou]/.test(a)) return [];
        const out = [a[0] + a];
        if (a.startsWith("ch")) out.push("t" + a);
        return out;
      });
      const spelledOut = SYLLABLES.get("っ").flatMap((s) => alts.map((a) => s + a));
      alts = [...doubled, ...spelledOut];
      sokuon = false;
    }
    tokens.push({ alts });
  }

  if (sokuon) tokens.push({ alts: SYLLABLES.get("っ") });

  // ん: "nn" / "n'" always work; a single "n" only when not followed by a vowel or y.
  tokens.forEach((tok, i) => {
    if (!tok.nasal) return;
    const after = tokens[i + 1];
    const ambiguous = after && after.alts.some((a) => /^[aeiouy]/.test(a));
    tok.alts = ambiguous ? ["nn", "n'"] : ["n", "nn", "n'"];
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

const primaryRomaji = (tokens) => tokens.map((alts) => alts[0]).join("");

WORDS.forEach((word) => {
  word.tokens = tokenizeKana(word.kana);
  word.answers = [primaryRomaji(word.tokens)];
});

// Romaji with macrons (kōhī, okāsan): try ā→aa, ō→ou / oo…
function matchWordRomaji(tokens, input) {
  const variants = new Set([input]);
  if (/[āīūēōâîûêô]/.test(input)) {
    const base = input.replace(/[āâ]/g, "aa").replace(/[īî]/g, "ii").replace(/[ūû]/g, "uu").replace(/[ēê]/g, "ee");
    variants.add(base.replace(/[ōô]/g, "ou")).add(base.replace(/[ōô]/g, "oo"));
  }
  return [...variants].some((v) => matchRomaji(tokens, v));
}

const typing = {
  words: [],
  index: 0,
  results: [],
  startedAt: 0,
  timer: null,
  finished: false,
  best: 0
};

function loadBestWpm() {
  try {
    typing.best = Number(localStorage.getItem("kanaTypingBest")) || 0;
  } catch {
    typing.best = 0;
  }
}

function saveBestWpm(wpm) {
  if (wpm <= typing.best) return false;
  typing.best = wpm;
  try {
    localStorage.setItem("kanaTypingBest", String(wpm));
  } catch {
    /* storage unavailable: keep in memory only */
  }
  return true;
}

function nextTypingWord() {
  const last = typing.words[typing.words.length - 1];
  let word;
  do {
    word = pickRandom(TYPING_WORDS);
  } while (word === last);
  typing.words.push({ kana: word, tokens: tokenizeKana(word) });
}

function typingStats(elapsedSec) {
  const correct = typing.results.filter((r) => r.ok);
  // Standard WPM: 5 characters (incl. the space) = 1 word.
  const correctChars = correct.reduce((sum, r) => sum + r.typed.length + 1, 0);
  const minutes = Math.max(elapsedSec, 1) / 60;
  return {
    wpm: Math.round(correctChars / 5 / minutes),
    correct: correct.length,
    wrong: typing.results.length - correct.length
  };
}

function renderTypingStrip() {
  const strip = refs.typingStrip;
  strip.replaceChildren();
  const from = Math.max(0, typing.index - 2);
  for (let i = from; i < typing.index + 7; i += 1) {
    while (typing.words.length <= i) nextTypingWord();
    const span = document.createElement("span");
    span.className = "w";
    span.textContent = typing.words[i].kana;
    if (i < typing.index) span.classList.add(typing.results[i].ok ? "ok" : "bad");
    if (i === typing.index) span.classList.add("current");
    strip.appendChild(span);
  }
}

function renderTypingStats() {
  const elapsed = typing.startedAt ? (performance.now() - typing.startedAt) / 1000 : 0;
  const left = Math.max(0, Math.ceil(TYPING_DURATION - elapsed));
  const s = typingStats(Math.min(elapsed, TYPING_DURATION));
  refs.typingTime.textContent = left;
  refs.typingTime.classList.toggle("low", typing.startedAt > 0 && left <= 10);
  refs.typingWpm.textContent = typing.startedAt ? s.wpm : 0;
  refs.typingCorrect.textContent = s.correct;
  refs.typingWrong.textContent = s.wrong;
  refs.typingBest.textContent = typing.best || "–";
}

function resetTyping() {
  clearInterval(typing.timer);
  Object.assign(typing, { words: [], index: 0, results: [], startedAt: 0, timer: null, finished: false });
  refs.typingInput.value = "";
  refs.typingInput.disabled = false;
  refs.typingInput.classList.remove("bad");
  refs.typingResult.classList.add("hidden");
  renderTypingStrip();
  renderTypingStats();
  refs.typingInput.focus();
}

function startTyping() {
  typing.startedAt = performance.now();
  typing.timer = setInterval(() => {
    if ((performance.now() - typing.startedAt) / 1000 >= TYPING_DURATION) finishTyping();
    else renderTypingStats();
  }, 100);
}

function submitTypingWord() {
  const typed = sanitizeRomaji(refs.typingInput.value);
  if (!typed || typing.finished) return;
  const word = typing.words[typing.index];
  typing.results.push({ kana: word.kana, typed, ok: matchRomaji(word.tokens, typed), expected: primaryRomaji(word.tokens) });
  typing.index += 1;
  refs.typingInput.value = "";
  refs.typingInput.classList.remove("bad");
  renderTypingStrip();
  renderTypingStats();
}

function finishTyping() {
  clearInterval(typing.timer);
  typing.finished = true;
  // Count a fully correct word that was still in the box when time ran out.
  const pending = sanitizeRomaji(refs.typingInput.value);
  if (pending && matchRomaji(typing.words[typing.index].tokens, pending)) submitTypingWord();
  refs.typingInput.disabled = true;
  renderTypingStats();

  const s = typingStats(TYPING_DURATION);
  const total = s.correct + s.wrong;
  const accuracy = total ? Math.round((s.correct / total) * 100) : 0;
  const isRecord = saveBestWpm(s.wpm);
  renderTypingStats();

  const box = refs.typingResult;
  box.replaceChildren();
  const h = document.createElement("h3");
  h.textContent = isRecord ? "Hết giờ! Kỷ lục mới 🎉" : "Hết giờ!";
  const big = document.createElement("div");
  big.className = "big";
  big.textContent = `${s.wpm} WPM`;
  const info = document.createElement("p");
  info.textContent = `Độ chính xác ${accuracy}% · ${s.correct} từ đúng · ${s.wrong} từ sai`;
  box.append(h, big, info);

  const mistakes = typing.results.filter((r) => !r.ok);
  if (mistakes.length) {
    const t = document.createElement("strong");
    t.textContent = "Từ gõ sai:";
    const ul = document.createElement("ul");
    mistakes.forEach((r) => {
      const li = document.createElement("li");
      const k = document.createElement("span");
      k.className = "kana";
      k.textContent = r.kana;
      li.append(k, ` → đáp án ${r.expected}, bạn gõ ${r.typed}`);
      ul.appendChild(li);
    });
    box.append(t, ul);
  }
  box.classList.remove("hidden");
  refs.typingRestart.focus();
}

function bindTyping() {
  loadBestWpm();
  refs.typingInput.addEventListener("input", () => {
    if (typing.finished) return;
    if (!typing.startedAt && refs.typingInput.value.trim()) startTyping();
    // Space (also on mobile keyboards) submits the word.
    if (/\s/.test(refs.typingInput.value)) {
      refs.typingInput.value = refs.typingInput.value.replace(/\s+/g, "");
      submitTypingWord();
      return;
    }
    const typed = sanitizeRomaji(refs.typingInput.value);
    const word = typing.words[typing.index];
    refs.typingInput.classList.toggle("bad", Boolean(typed) && !matchRomaji(word.tokens, typed, true));
  });
  refs.typingInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitTypingWord();
    } else if (e.key === "Escape") {
      resetTyping();
    }
  });
  refs.typingRestart.addEventListener("click", resetTyping);
  resetTyping();
}

// ---------- Handwriting whiteboard ----------

const writer = {
  chars: [],       // entries from the current filtered pool
  index: 0,
  mode: "trace",   // "trace" = faint guide, "recall" = hidden guide
  size: 12,
  erasing: false,
  strokes: [],     // { points: [{x, y, p}], size, erase } in 0..1 board coordinates
  current: null,
  ctx: null,
  graded: 0,
  correct: 0,
  grading: false
};

function syncWriteChars() {
  const prevId = writer.chars[writer.index]?.id;
  writer.chars = state.pools.single.length ? state.pools.single : ALL_ENTRIES.filter((e) => e.script === "hiragana");
  const keep = writer.chars.findIndex((e) => e.id === prevId);
  writer.index = keep >= 0 ? keep : 0;

  refs.writeChar.replaceChildren(
    ...writer.chars.map((entry, i) => {
      const opt = document.createElement("option");
      opt.value = i;
      // Romaji only: showing the kana here would give the answer away.
      opt.textContent = `${entry.answers[0]} · ${entry.script === "hiragana" ? "Hiragana" : "Katakana"}`;
      return opt;
    })
  );
  showWriteChar(writer.index, keep < 0);
}

function showWriteChar(i, clearBoard = true) {
  const n = writer.chars.length;
  if (!n) return;
  writer.index = ((i % n) + n) % n;
  const entry = writer.chars[writer.index];
  refs.writeChar.value = writer.index;
  // Hide any revealed/peeked model instantly *before* swapping in the new kana,
  // otherwise the fade-out transition briefly shows the answer in "Tự viết" mode.
  const guide = refs.writeGuide;
  guide.style.transition = "none";
  guide.classList.remove("reveal", "peek");
  void guide.offsetWidth;
  guide.textContent = entry.kana;
  requestAnimationFrame(() => (guide.style.transition = ""));
  refs.writeRomaji.textContent = `${entry.answers.join(" / ")} · ${entry.script === "hiragana" ? "Hiragana" : "Katakana"}`;
  if (clearBoard) {
    writer.strokes = [];
    redrawBoard();
    clearWriteResult();
  }
}

function clearWriteResult() {
  refs.writeResult.replaceChildren();
  refs.writeResult.classList.remove("ok", "bad");
  refs.writeGuide.classList.remove("reveal");
}

function renderWriteTally() {
  refs.writeTally.textContent = writer.graded
    ? `Đã chấm ${writer.graded} chữ · Đúng ${writer.correct} (${Math.round((writer.correct / writer.graded) * 100)}%)`
    : "";
}

async function gradeWriting() {
  if (writer.grading) return;
  const entry = writer.chars[writer.index];
  const user = shapeFromStrokes(writer.strokes);
  clearWriteResult();
  if (!entry || !user || !user.shape) {
    refs.writeResult.textContent = "Hãy viết chữ lên bảng trước khi chấm.";
    refs.writeResult.classList.add("bad");
    return;
  }

  writer.grading = true;
  refs.writeGrade.disabled = true;
  refs.writeGrade.textContent = "Đang chấm…";
  let r;
  try {
    r = await gradeShape(user.shape, user.strokeCount, entry);
  } finally {
    writer.grading = false;
    refs.writeGrade.disabled = false;
    refs.writeGrade.textContent = "Chấm điểm";
  }

  writer.graded += 1;
  if (r.ok) writer.correct += 1;
  renderWriteTally();

  const expected = r.expectedStrokes.join(" hoặc ");
  const strokeText = expected ? ` · ${r.strokeCount}/${expected} nét` : "";
  const parts = [];
  if (r.ok) {
    parts.push(`✓ Đúng! ${r.score} điểm${strokeText}`);
  } else if (r.shapeOk) {
    parts.push(`✗ Sai số nét: bạn viết ${r.strokeCount} nét, chuẩn là ${expected} nét · ${r.score} điểm`);
  } else {
    parts.push(`✗ Chưa đúng · ${r.score} điểm${strokeText}`);
  }
  refs.writeResult.replaceChildren(...parts);
  refs.writeResult.classList.add(r.ok ? "ok" : "bad");
  // Show the model on top of the writing so the learner can compare.
  refs.writeGuide.classList.add("reveal");
}

function setWriteMode(mode) {
  writer.mode = mode;
  [...refs.writeMode.children].forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
  refs.writeGuide.classList.toggle("off", mode === "recall");
  refs.writePeek.classList.toggle("hidden", mode !== "recall");
  refs.writeHint.textContent = mode === "recall"
    ? "Nhìn romaji rồi tự viết chữ, bấm Chấm điểm (Enter). Giữ nút \"xem mẫu\" để so sánh."
    : "Tô theo chữ mờ rồi bấm Chấm điểm (Enter). Cmd/Ctrl+Z để hoàn tác.";
}

function resizeBoard() {
  const canvas = refs.writeCanvas;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  writer.ctx = canvas.getContext("2d");
  redrawBoard();
}

function drawStroke(ctx, stroke, w) {
  const pts = stroke.points;
  if (!pts.length) return;
  const scale = w / 440; // pen sizes are tuned for a 440px board
  ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
  ctx.strokeStyle = ctx.fillStyle = "#1e2a2f";
  ctx.lineCap = ctx.lineJoin = "round";

  if (pts.length === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x * w, pts[0].y * w, (stroke.size * pts[0].p * scale) / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  // Smooth with quadratic curves through midpoints; width follows pen pressure.
  for (let i = 1; i < pts.length; i += 1) {
    const a = pts[i - 1];
    const b = pts[i];
    const prevMid = i > 1 ? { x: (pts[i - 2].x + a.x) / 2, y: (pts[i - 2].y + a.y) / 2 } : a;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    ctx.lineWidth = stroke.size * ((a.p + b.p) / 2) * scale;
    ctx.beginPath();
    ctx.moveTo(prevMid.x * w, prevMid.y * w);
    ctx.quadraticCurveTo(a.x * w, a.y * w, mid.x * w, mid.y * w);
    if (i === pts.length - 1) ctx.lineTo(b.x * w, b.y * w);
    ctx.stroke();
  }
}

function redrawBoard() {
  const ctx = writer.ctx;
  if (!ctx) return;
  const w = refs.writeCanvas.width;
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, refs.writeCanvas.height);
  writer.strokes.forEach((s) => drawStroke(ctx, s, w));
  if (writer.current) drawStroke(ctx, writer.current, w);
}

function boardPoint(e) {
  const rect = refs.writeCanvas.getBoundingClientRect();
  // Mouse/touch report pressure 0.5 (or 0); only real pens vary it.
  const p = e.pointerType === "pen" && e.pressure > 0 ? 0.35 + e.pressure * 1.1 : 1;
  return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height, p };
}

function undoStroke() {
  writer.strokes.pop();
  redrawBoard();
}

function bindWriter() {
  const canvas = refs.writeCanvas;

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
    clearWriteResult();
    writer.current = {
      points: [boardPoint(e)],
      size: writer.erasing ? writer.size * 3 : writer.size,
      erase: writer.erasing
    };
    redrawBoard();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!writer.current) return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    (events.length ? events : [e]).forEach((ev) => writer.current.points.push(boardPoint(ev)));
    redrawBoard();
  });
  const endStroke = () => {
    if (!writer.current) return;
    writer.strokes.push(writer.current);
    writer.current = null;
    redrawBoard();
  };
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);

  new ResizeObserver(resizeBoard).observe(refs.writeBoard);

  refs.writeChar.addEventListener("change", () => showWriteChar(Number(refs.writeChar.value)));
  refs.writePrev.addEventListener("click", () => showWriteChar(writer.index - 1));
  refs.writeNext.addEventListener("click", () => showWriteChar(writer.index + 1));
  refs.writeRandom.addEventListener("click", () => {
    if (writer.chars.length < 2) return showWriteChar(writer.index);
    let i;
    do i = Math.floor(Math.random() * writer.chars.length); while (i === writer.index);
    showWriteChar(i);
  });

  [...refs.writeMode.children].forEach((b) => b.addEventListener("click", () => setWriteMode(b.dataset.mode)));
  [...refs.writeSize.children].forEach((b) =>
    b.addEventListener("click", () => {
      writer.size = Number(b.dataset.size);
      [...refs.writeSize.children].forEach((x) => x.classList.toggle("active", x === b));
    })
  );

  refs.writeEraser.addEventListener("click", () => {
    writer.erasing = !writer.erasing;
    refs.writeEraser.setAttribute("aria-pressed", String(writer.erasing));
    canvas.classList.toggle("erasing", writer.erasing);
  });
  refs.writeUndo.addEventListener("click", undoStroke);
  refs.writeClear.addEventListener("click", () => {
    writer.strokes = [];
    redrawBoard();
    clearWriteResult();
  });
  refs.writeGrade.addEventListener("click", gradeWriting);

  const peek = (on) => refs.writeGuide.classList.toggle("peek", on && writer.mode === "recall");
  refs.writePeek.addEventListener("pointerdown", (e) => {
    peek(true);
    try {
      refs.writePeek.setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((t) => refs.writePeek.addEventListener(t, () => peek(false)));

  document.addEventListener("keydown", (e) => {
    const active = document.querySelector(".tab.active")?.dataset.tab;
    if (active !== "write") return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault();
      gradeWriting();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undoStroke();
    }
  });

  setWriteMode("trace");
}

// ---------- Handwriting grading ----------
// Both the user's ink and the reference glyph are normalised to a 64×64 grid (fit to
// bounding box, aspect kept), thinned to a 1px skeleton, then compared with a symmetric
// chamfer distance. The writing is ranked against every kana of the same script.

const GRID = 64;
const GRID_BOX = 52;
// Same thresholds as the first version of the handwriting grader.
// good: distance that earns 100 · pass: loosest distance still graded correct
// tieMargin: target may be this much farther than the closest kana and still count
const GRADE = { good: 1.5, pass: 3.8, bad: 6, tieMargin: 1.1, strokePenalty: 0.35, cap: 7, scoreBoost: 1 };

const STROKES = (() => {
  const map = new Map();
  const table =
    "あ3い2う2え2お3か3き4く1け3こ2さ3し1す2せ3そ1た4ち2つ1て1と2な4に3ぬ2ね2の1は3ひ1ふ4へ1ほ4ま3み2む3め2も3" +
    "や3ゆ2よ2ら2り2る1れ2ろ1わ2を3ん1" +
    "ア2イ2ウ3エ3オ3カ2キ3ク2ケ3コ2サ3シ3ス2セ2ソ2タ3チ3ツ3テ3ト2ナ2ニ2ヌ2ネ4ノ1ハ2ヒ2フ1ヘ1ホ4マ2ミ3ム2メ2モ3" +
    "ヤ2ユ2ヨ3ラ2リ2ル2レ1ロ3ワ2ヲ3ン2";
  for (let i = 0; i < table.length; i += 2) map.set(table[i], [Number(table[i + 1])]);
  // Common accepted variants (school vs. font forms).
  [["き", 3], ["さ", 2], ["そ", 2], ["り", 1], ["ふ", 3], ["ネ", 3]].forEach(([k, n]) => map.get(k).push(n));
  return map;
})();

const SMALL_TO_BIG = (() => {
  const map = new Map();
  [..."ぁあぃいぅうぇえぉおゃやゅゆょよっつ"].forEach((ch, i, arr) => {
    if (i % 2 === 0) {
      map.set(ch, arr[i + 1]);
      map.set(toKatakana(ch), toKatakana(arr[i + 1]));
    }
  });
  return map;
})();

const canonicalKana = (kana) => SMALL_TO_BIG.get(kana) || kana;

function strokeCountsFor(kana) {
  const parts = [...canonicalKana(kana).normalize("NFD")];
  const extra = parts.includes("\u3099") ? 2 : parts.includes("\u309a") ? 1 : 0;
  return (STROKES.get(parts[0]) || []).map((n) => n + extra);
}

// Aspect-ratio adaptive normalisation: long side fills the box, short side is
// stretched part-way toward square so proportion differences matter less.
function normaliseBox(bw, bh) {
  const ratio = Math.min(bw, bh) / Math.max(bw, bh);
  const adapted = Math.sqrt(Math.sin((Math.PI / 2) * ratio));
  const long = GRID_BOX;
  const short = GRID_BOX * adapted;
  const [w, h] = bw >= bh ? [long, short] : [short, long];
  return { sx: w / bw, sy: h / bh, ox: (GRID - w) / 2, oy: (GRID - h) / 2 };
}

function makeCanvas(n) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  return c;
}

function alphaGrid(ctx, threshold = 50) {
  const data = ctx.getImageData(0, 0, GRID, GRID).data;
  const grid = new Uint8Array(GRID * GRID);
  for (let i = 0; i < grid.length; i += 1) grid[i] = data[i * 4 + 3] > threshold ? 1 : 0;
  return grid;
}

// Zhang–Suen thinning.
function thinGrid(g) {
  const N = GRID;
  const del = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (let pass = 0; pass < 2; pass += 1) {
      del.length = 0;
      for (let y = 1; y < N - 1; y += 1) {
        for (let x = 1; x < N - 1; x += 1) {
          const i = y * N + x;
          if (!g[i]) continue;
          const p = [g[i - N], g[i - N + 1], g[i + 1], g[i + N + 1], g[i + N], g[i + N - 1], g[i - 1], g[i - N - 1]];
          const b = p.reduce((s, v) => s + v, 0);
          if (b < 2 || b > 6) continue;
          let a = 0;
          for (let k = 0; k < 8; k += 1) if (!p[k] && p[(k + 1) % 8]) a += 1;
          if (a !== 1) continue;
          const [p2, , p4, , p6, , p8] = p;
          if (pass === 0 ? (p2 && p4 && p6) || (p4 && p6 && p8) : (p2 && p4 && p8) || (p2 && p6 && p8)) continue;
          del.push(i);
        }
      }
      del.forEach((i) => (g[i] = 0));
      if (del.length) changed = true;
    }
  }
  return g;
}

// Chamfer (3-4) distance transform, in pixels.
function distanceMap(g) {
  const N = GRID;
  const d = new Float32Array(N * N);
  for (let i = 0; i < d.length; i += 1) d[i] = g[i] ? 0 : 1e6;
  const relax = (i, j, w) => {
    if (d[j] + w < d[i]) d[i] = d[j] + w;
  };
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const i = y * N + x;
      if (x > 0) relax(i, i - 1, 3);
      if (y > 0) {
        relax(i, i - N, 3);
        if (x > 0) relax(i, i - N - 1, 4);
        if (x < N - 1) relax(i, i - N + 1, 4);
      }
    }
  }
  for (let y = N - 1; y >= 0; y -= 1) {
    for (let x = N - 1; x >= 0; x -= 1) {
      const i = y * N + x;
      if (x < N - 1) relax(i, i + 1, 3);
      if (y < N - 1) {
        relax(i, i + N, 3);
        if (x < N - 1) relax(i, i + N + 1, 4);
        if (x > 0) relax(i, i + N - 1, 4);
      }
    }
  }
  for (let i = 0; i < d.length; i += 1) d[i] /= 3;
  return d;
}

function makeShape(grid) {
  let count = 0;
  for (let i = 0; i < grid.length; i += 1) count += grid[i];
  return count ? { grid, dt: distanceMap(grid), count } : null;
}

// Normalise any canvas with ink (alpha) into a shape.
function shapeFromCanvas(src) {
  const ctx = src.getContext("2d", { willReadFrequently: true });
  const { width: w, height: h } = src;
  const data = ctx.getImageData(0, 0, w, h).data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (data[(y * w + x) * 4 + 3] > 40) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const n = normaliseBox(bw, bh);
  const out = makeCanvas(GRID);
  const o = out.getContext("2d", { willReadFrequently: true });
  o.imageSmoothingQuality = "high";
  o.drawImage(src, minX, minY, bw, bh, n.ox, n.oy, bw * n.sx, bh * n.sy);
  return makeShape(thinGrid(alphaGrid(o, 50)));
}

function visibleInkStrokes(strokes) {
  // An ink stroke counts if any of its points survives the later eraser strokes.
  return strokes.filter((s, idx) => {
    if (s.erase) return false;
    const erasers = strokes.slice(idx + 1).filter((e) => e.erase);
    if (!erasers.length) return true;
    return s.points.some((pt) =>
      !erasers.some((e) => e.points.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < e.size / 440 / 2))
    );
  });
}

// Render the user's strokes straight into the grid with a fixed pen width.
function shapeFromStrokes(strokes) {
  const ink = visibleInkStrokes(strokes);
  const pts = ink.flatMap((s) => s.points);
  if (!pts.length) return null;
  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const minY = Math.min(...pts.map((p) => p.y));
  const maxY = Math.max(...pts.map((p) => p.y));
  const n = normaliseBox(Math.max(maxX - minX, 0.01), Math.max(maxY - minY, 0.01));
  const s = Math.max(n.sx, n.sy); // for eraser width

  const c = makeCanvas(GRID);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = ctx.fillStyle = "#000";
  const map = (p) => [n.ox + (p.x - minX) * n.sx, n.oy + (p.y - minY) * n.sy];
  strokes.forEach((stroke) => {
    ctx.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
    ctx.lineWidth = stroke.erase ? (stroke.size / 440) * s : 2.6;
    const mp = stroke.points.map(map);
    ctx.beginPath();
    if (mp.length === 1) {
      ctx.arc(mp[0][0], mp[0][1], ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.moveTo(...mp[0]);
    mp.slice(1).forEach((q) => ctx.lineTo(...q));
    ctx.stroke();
  });
  return { shape: makeShape(thinGrid(alphaGrid(ctx, 60))), strokeCount: ink.length };
}

const GLYPH_FONT = '500 200px "M PLUS Rounded 1c"';
const glyphCache = new Map();

async function glyphShape(kana) {
  if (glyphCache.has(kana)) return glyphCache.get(kana);
  try {
    await document.fonts.load(GLYPH_FONT, kana);
  } catch {
    /* fall back to whatever font is available */
  }
  const c = makeCanvas(256);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.font = GLYPH_FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(kana, 128, 128);
  const shape = shapeFromCanvas(c);
  glyphCache.set(kana, shape);
  return shape;
}

function meanDistance(a, b) {
  let sum = 0;
  // Truncated chamfer: one stray flourish shouldn't dominate the score.
  for (let i = 0; i < a.grid.length; i += 1) if (a.grid[i]) sum += Math.min(b.dt[i], GRADE.cap);
  return sum / a.count;
}

const shapeDistance = (a, b) => (meanDistance(a, b) + meanDistance(b, a)) / 2;

function gradeCandidates(script) {
  const seen = new Set();
  return ALL_ENTRIES.filter((e) => {
    const k = canonicalKana(e.kana);
    if (e.script !== script || seen.has(k)) return false;
    seen.add(k);
    return true;
  }).map((e) => canonicalKana(e.kana));
}

// Returns { ok, shapeOk, strokesOk, score, strokeCount, expectedStrokes, lookalike, distance }.
async function gradeShape(shape, strokeCount, entry) {
  const target = canonicalKana(entry.kana);
  const expectedStrokes = strokeCountsFor(entry.kana);
  const ranked = [];
  for (const kana of gradeCandidates(entry.script)) {
    const ref = await glyphShape(kana);
    if (!ref) continue;
    const counts = strokeCountsFor(kana);
    const off = counts.length ? Math.min(...counts.map((n) => Math.abs(n - strokeCount))) : 0;
    const there = meanDistance(shape, ref);
    const back = meanDistance(ref, shape);
    const raw = (there + back) / 2;
    ranked.push({ kana, raw, worst: Math.max(there, back), adjusted: raw * (1 + GRADE.strokePenalty * off) });
  }
  ranked.sort((a, b) => a.adjusted - b.adjusted);

  const mine = ranked.find((r) => r.kana === target);
  const best = ranked[0];
  const shapeOk = mine.raw <= GRADE.pass && mine.adjusted <= best.adjusted * GRADE.tieMargin;
  const strokeOff = expectedStrokes.length ? Math.min(...expectedStrokes.map((n) => Math.abs(n - strokeCount))) : 0;
  const strokesOk = strokeOff === 0;
  // Name another kana only if the writing would actually pass as that kana.
  const lookalike = best.kana !== target && best.raw <= GRADE.pass ? best.kana : null;
  // 100 at "good", 60 at the pass line, 0 at "bad" — so a pass always reads ≥ 60.
  const d = mine.raw;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const score = d <= GRADE.pass
    ? 60 + 40 * clamp01((GRADE.pass - d) / (GRADE.pass - GRADE.good))
    : 60 * clamp01((GRADE.bad - d) / (GRADE.bad - GRADE.pass));
  return {
    ok: shapeOk && strokesOk,
    shapeOk,
    strokesOk,
    // Clearly a different kana → keep the score low so it doesn't look "almost right".
    score: Math.round(
      shapeOk && strokesOk
        ? Math.min(100, Math.max(60, score) * GRADE.scoreBoost)
        : Math.min(score * GRADE.scoreBoost, lookalike ? 30 : shapeOk ? 50 : 59)
    ),
    strokeCount,
    expectedStrokes,
    lookalike,
    distance: mine.raw,
    ranked
  };
}

function renderCurrentTabQuestion() {
  const activeTab = document.querySelector(".tab.active")?.dataset.tab;
  if (activeTab === "input") nextInputQuestion();
  if (activeTab === "choose") nextChooseQuestion();
  if (activeTab === "flash") nextFlashQuestion();
  if (activeTab === "typing") refs.typingInput.focus();
}

function switchTab(tabName) {
  refs.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabName));
  refs.tabBodies.forEach((body) => body.classList.toggle("active", body.id === `tab-${tabName}`));
  renderCurrentTabQuestion();
}

function bindEvents() {
  refs.scriptHiragana.addEventListener("change", () => {
    refs.scriptHiragana.checked ? state.scripts.add("hiragana") : state.scripts.delete("hiragana");
    if (state.scripts.size === 0) {
      state.scripts.add("hiragana");
      refs.scriptHiragana.checked = true;
    }
    refreshPools();
  });

  refs.scriptKatakana.addEventListener("change", () => {
    refs.scriptKatakana.checked ? state.scripts.add("katakana") : state.scripts.delete("katakana");
    if (state.scripts.size === 0) {
      state.scripts.add("katakana");
      refs.scriptKatakana.checked = true;
    }
    refreshPools();
  });

  refs.scope.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      state.scope = radio.value;
      refs.rowPickerWrap.classList.toggle("hidden", state.scope !== "row");
      refs.customPickerWrap.classList.toggle("hidden", state.scope !== "custom");
      refreshPools();
    });
  });

  refs.toggleDakuten.addEventListener("change", () => {
    state.includeDakuten = refs.toggleDakuten.checked;
    refreshPools();
  });

  refs.toggleHandakuten.addEventListener("change", () => {
    state.includeHandakuten = refs.toggleHandakuten.checked;
    refreshPools();
  });

  refs.toggleSokuon.addEventListener("change", () => {
    state.includeSokuon = refs.toggleSokuon.checked;
    refreshPools();
  });

  refs.toggleSmall.addEventListener("change", () => {
    state.includeSmall = refs.toggleSmall.checked;
    refreshPools();
  });

  refs.customPicker.addEventListener("change", () => {
    state.selectedCharIds = new Set([...refs.customPicker.selectedOptions].map((opt) => opt.value));
    refreshPools({ rebuildPicker: false });
  });

  refs.tabs.forEach((tab) => tab.addEventListener("click", () => switchTab(tab.dataset.tab)));

  refs.inputNextBtn.addEventListener("click", nextInputQuestion);
  refs.inputModeType.addEventListener("change", nextInputQuestion);
  refs.inputForm.addEventListener("submit", submitInputAnswer);
  refs.inputRevealBtn.addEventListener("click", revealInputAnswer);

  refs.chooseNextBtn.addEventListener("click", nextChooseQuestion);
  refs.chooseModeType.addEventListener("change", nextChooseQuestion);

  refs.flashNextBtn.addEventListener("click", nextFlashQuestion);
  refs.flashModeType.addEventListener("change", nextFlashQuestion);
  refs.flashCard.addEventListener("click", flipFlashCard);
}

function init() {
  buildRowPicker();
  bindEvents();
  bindChart();
  bindTyping();
  bindWriter();
  refreshPools();
}

init();
