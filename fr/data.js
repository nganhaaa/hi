"use strict";

// Dữ liệu phần phát âm tiếng Pháp: bảng chữ cái, dấu, bảng âm, ghép vần và dữ liệu bài tập.
// Ví dụ dạng "ch{au}d|nóng": phần trong {} là chữ đang học, sau | là nghĩa.

// ---------- Bảng chữ cái ----------

// [chữ, tên chữ, IPA của tên, đọc gần đúng, từ ví dụ, nghĩa, lưu ý?]
const FR_ALPHABET = [
  ["A", "a", "a", "a", "ami", "bạn"],
  ["B", "bé", "be", "bê", "bébé", "em bé"],
  ["C", "cé", "se", "xê", "café", "cà phê", "Tên chữ đọc \"xê\" (tiếng Anh đọc \"si\")."],
  ["D", "dé", "de", "đê", "dame", "quý bà"],
  ["E", "e", "ə", "ơ", "petit", "nhỏ", "Tên chữ E đọc \"ơ\", dễ nhầm với I (\"i\")."],
  ["F", "effe", "ɛf", "ép-phơ", "fleur", "bông hoa"],
  ["G", "gé", "ʒe", "giê", "gare", "nhà ga", "G đọc \"giê\", J đọc \"gi\": hai chữ hay bị đánh vần nhầm."],
  ["H", "ache", "aʃ", "át-sơ", "hôtel", "khách sạn", "Chữ h trong từ luôn câm."],
  ["I", "i", "i", "i", "île", "hòn đảo"],
  ["J", "ji", "ʒi", "gi", "jour", "ngày"],
  ["K", "ka", "ka", "ca", "kilo", "ki-lô"],
  ["L", "elle", "ɛl", "e-lơ", "lune", "mặt trăng"],
  ["M", "emme", "ɛm", "em-mơ", "mère", "mẹ"],
  ["N", "enne", "ɛn", "en-nơ", "nuit", "đêm"],
  ["O", "o", "o", "ô", "orange", "quả cam"],
  ["P", "pé", "pe", "pê", "père", "bố"],
  ["Q", "qu", "ky", "kuy", "quatre", "bốn", "Q hầu như luôn đi với u: qu đọc \"k\"."],
  ["R", "erre", "ɛʁ", "e-rơ", "rue", "con phố", "R phát âm ở cuống họng, không rung đầu lưỡi."],
  ["S", "esse", "ɛs", "ét-xơ", "soleil", "mặt trời"],
  ["T", "té", "te", "tê", "table", "cái bàn"],
  ["U", "u", "y", "uy", "lune", "mặt trăng", "Chu môi như nói \"u\" nhưng lưỡi đặt như \"i\"."],
  ["V", "vé", "ve", "vê", "vélo", "xe đạp"],
  ["W", "double vé", "dubləve", "đu-blơ-vê", "wagon", "toa tàu", "Nghĩa đen: \"hai chữ V\". Chỉ có trong từ mượn."],
  ["X", "ixe", "iks", "íc-xơ", "taxi", "tắc-xi"],
  ["Y", "i grec", "iɡʁɛk", "i-grếch", "stylo", "cái bút", "Nghĩa đen: \"chữ i Hy Lạp\". Đọc như i."],
  ["Z", "zède", "zɛd", "dét", "zéro", "số không"]
];

// Nhóm chữ có tên dễ nghe nhầm: bài "Nghe chữ cái" ưu tiên lấy đáp án nhiễu trong nhóm.
const LETTER_CONFUSE = ["EIU", "GJ", "BDPTV", "MN", "QKU", "CSXZ", "AH", "LR", "OEU", "FSX"];

// Tên chữ đọc khi đánh vần chữ có dấu.
const ACCENT_SPELL = {
  "é": "E accent aigu", "è": "E accent grave", "ê": "E accent circonflexe", "ë": "E tréma",
  "à": "A accent grave", "â": "A accent circonflexe", "î": "I accent circonflexe", "ï": "I tréma",
  "ô": "O accent circonflexe", "û": "U accent circonflexe", "ù": "U accent grave", "ü": "U tréma",
  "ç": "C cédille"
};

// ---------- Dấu ----------

const FR_ACCENTS = [
  {
    mark: "é", name: "accent aigu", vi: "dấu sắc", letters: "é",
    rule: "Chỉ đặt trên chữ e. é luôn đọc /e/ như \"ê\" tiếng Việt: miệng dẹt, căng như đang cười.",
    examples: [["été", "mùa hè"], ["café", "cà phê"], ["école", "trường học"], ["bébé", "em bé"]]
  },
  {
    mark: "è", name: "accent grave", vi: "dấu huyền", letters: "è à ù",
    rule: "è đọc /ɛ/ như \"e\" tiếng Việt (miệng mở hơn é). Trên à và ù dấu không đổi cách đọc, chỉ để phân biệt từ: a (có) / à (ở, tới), ou (hoặc) / où (ở đâu).",
    examples: [["mère", "mẹ"], ["très", "rất"], ["voilà", "đây rồi"], ["où", "ở đâu"]]
  },
  {
    mark: "ê", name: "accent circonflexe", vi: "dấu mũ", letters: "â ê î ô û",
    rule: "ê đọc /ɛ/ như è. ô đọc /o/ như \"ô\". â, î, û gần như không đổi âm. Dấu mũ thường thay cho chữ s đã mất: forêt (forest), hôpital (hospital).",
    examples: [["fête", "lễ hội"], ["hôtel", "khách sạn"], ["île", "hòn đảo"], ["gâteau", "bánh ngọt"]]
  },
  {
    mark: "ë", name: "tréma", vi: "dấu hai chấm", letters: "ë ï ü ÿ",
    rule: "Báo nguyên âm này đọc tách riêng, không ghép với nguyên âm đứng trước: maïs đọc ma-ít, khác mais đọc \"me\".",
    examples: [["Noël", "Giáng sinh"], ["maïs", "ngô"], ["naïf", "ngây thơ"], ["Hanoï", "Hà Nội"]]
  },
  {
    mark: "ç", name: "cédille", vi: "dấu móc dưới", letters: "ç",
    rule: "Chỉ có ç. c đứng trước a, o, u thường đọc /k/; thêm móc dưới để đọc /s/.",
    examples: [["ça", "cái đó"], ["garçon", "cậu bé"], ["français", "tiếng Pháp"], ["leçon", "bài học"]]
  }
];

// Chữ ghép.
const FR_LIGATURES = [
  ["œ", "o e dính liền", "Đọc như eu: /œ/ hoặc /ø/.", [["sœur", "chị/em gái"], ["cœur", "trái tim"], ["œuf", "quả trứng"]]],
  ["æ", "a e dính liền", "Rất hiếm, đọc /e/.", [["ex æquo", "ngang hàng"]]]
];

// Cặp từ chỉ khác nhau ở dấu: [không dấu, nghĩa, có dấu, nghĩa].
const ACCENT_PAIRS = [
  ["a", "có (il a)", "à", "ở, tới"],
  ["ou", "hoặc", "où", "ở đâu"],
  ["la", "(mạo từ giống cái)", "là", "ở đó"],
  ["du", "(mạo từ bộ phận)", "dû", "phải (quá khứ của devoir)"],
  ["sur", "trên", "sûr", "chắc chắn"],
  ["mais", "nhưng", "maïs", "ngô"],
  ["tache", "vết bẩn", "tâche", "nhiệm vụ"],
  ["pécheur", "người có tội", "pêcheur", "người câu cá"]
];

// Thêm từ có dấu cho bài "Chọn chính tả đúng" (ngoài từ có dấu trong words.js).
const FR_ACCENT_WORDS = [
  ["élève", "học sinh"], ["très", "rất"], ["déjà", "rồi, đã"], ["voilà", "đây rồi"],
  ["forêt", "rừng"], ["château", "lâu đài"], ["goût", "vị"], ["leçon", "bài học"],
  ["Noël", "Giáng sinh"], ["maïs", "ngô"], ["problème", "vấn đề"], ["théâtre", "nhà hát"],
  ["fête", "lễ hội"], ["île", "hòn đảo"], ["âge", "tuổi"], ["naïf", "ngây thơ"],
  ["crème", "kem"], ["première", "đầu tiên"], ["répéter", "nhắc lại"], ["préférer", "thích hơn"],
  ["célèbre", "nổi tiếng"], ["français", "tiếng Pháp"], ["garçon", "cậu bé"], ["été", "mùa hè"],
  ["où", "ở đâu"], ["bientôt", "sắp, sớm"], ["sûr", "chắc chắn"], ["collège", "trường cấp 2"]
];

// ---------- Bảng âm ----------

// Nhóm: [tên nhóm, ghi chú, [âm]]. Âm: [id, IPA, đọc gần đúng, cách viết, mẹo, [ví dụ]].
const FR_SOUND_GROUPS = [
  ["Nguyên âm miệng", "Phần lớn nguyên âm tiếng Pháp đọc căng và gọn, không lướt sang âm khác như \"ai\", \"ao\" tiếng Việt.", [
    ["a", "a", "a", "a, à, â", "Như a tiếng Việt.", ["ch{a}t|con mèo", "l{à}|ở đó", "g{â}teau|bánh ngọt", "m{a}dame|quý bà"]],
    ["schwa", "ə", "ơ (nhẹ)", "e không dấu ở cuối âm tiết", "Ngắn và nhẹ; khi nói nhanh thường bị nuốt: petit → p'tit.", ["l{e}|(mạo từ)", "p{e}tit|nhỏ", "d{e}main|ngày mai", "r{e}garder|nhìn"]],
    ["e", "e", "ê", "é, er / ez cuối từ, et", "Miệng dẹt, căng. Đuôi -er của động từ và -ez đều đọc \"ê\".", ["caf{é}|cà phê", "{é}cole|trường học", "parl{er}|nói", "n{ez}|cái mũi"]],
    ["E", "ɛ", "e", "è, ê, ai, ei, e + phụ âm được đọc", "Miệng mở hơn é. e đứng trước phụ âm được đọc cũng ra \"e\": merci, mer.", ["m{è}re|mẹ", "t{ê}te|cái đầu", "l{ai}t|sữa", "n{ei}ge|tuyết", "m{e}rci|cảm ơn"]],
    ["i", "i", "i", "i, î, ï, y", "Như i tiếng Việt, căng môi.", ["l{i}t|cái giường", "{î}le|hòn đảo", "st{y}lo|cái bút"]],
    ["O", "ɔ", "o", "o trước phụ âm được đọc", "Miệng mở tròn như \"o\" tiếng Việt.", ["p{o}rte|cửa ra vào", "éc{o}le|trường học", "p{o}mme|quả táo", "b{o}l|cái bát"]],
    ["o", "o", "ô", "o cuối âm tiết, ô, au, eau", "Môi tròn và khép như \"ô\".", ["vél{o}|xe đạp", "h{ô}tel|khách sạn", "ch{au}d|nóng", "b{eau}|đẹp", "cad{eau}|món quà"]],
    ["y", "y", "uy (chu môi)", "u, û", "Âm khó nhất với người Việt: chu môi như \"u\" nhưng lưỡi đặt như \"i\". Đừng đọc thành \"u\".", ["t{u}|bạn (ngôi thứ 2)", "r{u}e|con phố", "s{û}r|chắc chắn", "m{u}r|bức tường"]],
    ["u", "u", "u", "ou, où, oû", "Như u tiếng Việt.", ["v{ou}s|các bạn, ngài", "{où}|ở đâu", "g{oû}t|vị", "r{ou}ge|màu đỏ"]],
    ["eu", "ø", "ơ chu môi (khép)", "eu, œu cuối âm tiết", "Nói \"ê\" rồi chu tròn môi.", ["d{eu}x|hai", "bl{eu}|xanh dương", "j{eu}|trò chơi", "n{œu}d|nút thắt"]],
    ["oe", "œ", "ơ chu môi (mở)", "eu, œu trước phụ âm được đọc", "Như /ø/ nhưng miệng mở hơn.", ["p{eu}r|nỗi sợ", "fl{eu}r|bông hoa", "s{œu}r|chị/em gái", "c{œu}r|trái tim"]],
    ["wa", "wa", "oa", "oi, oy", "oi luôn đọc \"oa\", không bao giờ đọc \"oi\".", ["m{oi}|tôi", "r{oi}|nhà vua", "tr{oi}s|ba", "v{oi}ture|ô tô"]]
  ]],
  ["Nguyên âm mũi", "Hơi đi qua cả mũi, lưỡi không chạm răng: không có âm \"n\" hay \"m\" ở cuối. n/m đứng trước nguyên âm, hoặc nn/mm, thì KHÔNG đọc mũi: une, bonne, ami.", [
    ["an", "ɑ̃", "ăng (mũi)", "an, am, en, em", "Viết m thay n trước b, p: chambre, temps.", ["{en}fant|đứa trẻ", "ch{am}bre|căn phòng", "t{em}ps|thời gian", "bl{an}c|màu trắng", "v{en}t|gió"]],
    ["on", "ɔ̃", "ông (mũi)", "on, om", "Môi tròn, hơi qua mũi.", ["b{on}|tốt, ngon", "n{om}|tên", "mais{on}|ngôi nhà", "p{on}t|cây cầu"]],
    ["in", "ɛ̃", "anh (mũi)", "in, im, ain, aim, ein, un, um, yn", "Nhiều cách viết, một âm. un trước kia đọc khác (/œ̃/), nay phần lớn người Pháp đọc như in.", ["v{in}|rượu vang", "p{ain}|bánh mì", "pl{ein}|đầy", "f{aim}|cơn đói", "{un}|một", "s{im}ple|đơn giản"]],
    ["ien", "jɛ̃", "i-anh (mũi)", "ien", "i lướt nhanh sang /ɛ̃/.", ["b{ien}|tốt, giỏi", "ch{ien}|con chó", "r{ien}|không gì cả"]],
    ["oin", "wɛ̃", "oanh (mũi)", "oin", "Khác oi (oa): có thêm n nên thành âm mũi.", ["l{oin}|xa", "p{oin}t|điểm", "c{oin}|góc"]]
  ]],
  ["Bán nguyên âm", "Âm lướt rất nhanh, đi liền với nguyên âm bên cạnh.", [
    ["j", "j", "y (lướt)", "ill, il cuối từ (sau nguyên âm), y, i + nguyên âm", "ill sau phụ âm đọc \"i-y\": fille /fij/. Ngoại lệ đọc l: ville, mille, tranquille.", ["f{ill}e|con gái", "trava{il}|công việc", "sole{il}|mặt trời", "{y}eux|đôi mắt", "fam{ill}e|gia đình"]],
    ["wi", "ɥi", "uy (lướt nhanh)", "ui", "Âm u kiểu Pháp (/y/) lướt sang i.", ["n{ui}t|đêm", "h{ui}t|tám", "l{ui}|anh ấy", "fr{ui}t|trái cây"]]
  ]],
  ["Phụ âm cần nhớ", "Các phụ âm còn lại (b, d, l, m, n, p, v…) đọc gần như tiếng Việt. p, t, k không bật hơi.", [
    ["s", "s", "x", "s, ss, c + e/i/y, ç, t trong -tion", "s đứng giữa hai nguyên âm thì đọc /z/, muốn đọc /s/ phải viết ss.", ["{s}alut|chào", "poi{ss}on|con cá", "{c}inéma|rạp chiếu phim", "gar{ç}on|cậu bé", "na{t}ion|quốc gia"]],
    ["z", "z", "d (giọng Bắc)", "s giữa hai nguyên âm, z", "Rung dây thanh, như \"d\" giọng Hà Nội.", ["mai{s}on|ngôi nhà", "ro{s}e|hoa hồng", "{z}éro|số không", "cou{s}in|anh em họ"]],
    ["k", "k", "c / k", "c + a/o/u/phụ âm, qu, k", "qu luôn đọc /k/, chữ u câm.", ["{c}afé|cà phê", "{qu}atre|bốn", "{c}lasse|lớp học", "{k}ilo|ki-lô"]],
    ["g", "ɡ", "g", "g + a/o/u/phụ âm, gu + e/i", "Muốn đọc /g/ trước e, i phải viết gu (u câm).", ["{g}are|nhà ga", "{g}ros|to, béo", "{gu}itare|đàn ghi-ta", "{gu}erre|chiến tranh"]],
    ["zh", "ʒ", "gi (chu môi)", "j, g + e/i/y, ge + a/o", "Như \"gi\" nhưng chu môi, có rung. Muốn đọc /ʒ/ trước a, o thì viết ge: pigeon, mangeons.", ["{j}our|ngày", "rou{g}e|màu đỏ", "{g}irafe|hươu cao cổ", "pi{ge}on|chim bồ câu"]],
    ["sh", "ʃ", "s uốn lưỡi (sh)", "ch", "Như \"s\" uốn lưỡi, môi chu ra.", ["{ch}at|con mèo", "{ch}ocolat|sô-cô-la", "va{ch}e|con bò", "{ch}aise|cái ghế"]],
    ["ny", "ɲ", "nh", "gn", "Như \"nh\" tiếng Việt.", ["monta{gn}e|núi", "li{gn}e|đường kẻ", "champa{gn}e|rượu sâm-panh"]],
    ["f", "f", "ph", "f, ph", "ph đọc như f.", ["{ph}oto|bức ảnh", "télé{ph}one|điện thoại", "{f}leur|bông hoa"]],
    ["t", "t", "t", "t, th", "th đọc như t, không bật hơi.", ["{th}é|trà", "{th}éâtre|nhà hát", "{t}able|cái bàn"]],
    ["r", "ʁ", "r họng", "r, rr", "Không rung đầu lưỡi; âm phát ra ở cuống họng, gần như \"gh\" khàn.", ["{r}ue|con phố", "Pa{r}is|Pa-ri", "me{r}ci|cảm ơn", "{r}ose|hoa hồng"]],
    ["silent", "∅", "câm", "h, e cuối từ, phần lớn phụ âm cuối", "h luôn câm. Phụ âm cuối thường câm, trừ c, r, f, l (nhớ: CaReFuL).", ["{h}ôtel|khách sạn", "peti{t}|nhỏ", "gran{d}|to", "ros{e}|hoa hồng", "beaucou{p}|nhiều"]]
  ]]
];

// Các âm quá gần nhau: không dùng làm đáp án nhiễu của nhau trong bài "Âm nào?".
const SOUND_PARTNERS = [["e", "E"], ["o", "O"], ["eu", "oe"], ["eu", "schwa"], ["oe", "schwa"], ["in", "ien"], ["in", "oin"], ["wa", "oin"], ["j", "i"], ["wi", "y"], ["wi", "i"]];

// ---------- Ghép vần ----------

// Phụ âm (hàng) × vần (cột). Cách viết đổi theo vần: c → qu, g → gu trước e/i.
const SYL_VOWELS = [
  ["a", "a"], ["é", "e"], ["i", "i"], ["o", "o"], ["ou", "u"], ["u", "y"],
  ["eu", "ø"], ["oi", "wa"], ["an", "ɑ̃"], ["on", "ɔ̃"], ["in", "ɛ̃"]
];
// [nhãn, IPA, cách viết thường, cách viết trước é/i/eu/in?]
const SYL_CONSONANTS = [
  ["b", "b", "b"], ["c / qu", "k", "c", "qu"], ["ch", "ʃ", "ch"], ["d", "d", "d"], ["f", "f", "f"],
  ["g / gu", "ɡ", "g", "gu"], ["j", "ʒ", "j"], ["l", "l", "l"], ["m", "m", "m"], ["n", "n", "n"],
  ["p", "p", "p"], ["r", "ʁ", "r"], ["s", "s", "s"], ["t", "t", "t"], ["v", "v", "v"], ["z", "z", "z"]
];
const SYL_SOFT = new Set(["é", "i", "eu", "in"]);

// ---------- Chữ câm ----------

// Chữ trong () là chữ câm. Từ không có () thì mọi chữ đều được đọc.
const SILENT_WORDS = [
  "peti(t)|nhỏ", "gran(d)|to, lớn", "deu(x)|hai", "ne(z)|cái mũi", "beaucou(p)|nhiều", "tro(p)|quá",
  "tem(ps)|thời gian", "cor(ps)|cơ thể", "lou(p)|chó sói", "(h)ôtel|khách sạn", "(h)eur(e)|giờ",
  "(h)omm(e)|đàn ông", "Pari(s)|Pa-ri", "chocola(t)|sô-cô-la", "salu(t)|chào", "li(t)|cái giường",
  "nui(t)|đêm", "cha(t)|con mèo", "spor(t)|thể thao", "ver(t)|màu xanh lá", "gro(s)|to, béo",
  "ri(z)|gạo, cơm", "pri(x)|giá", "vin(gt)|hai mươi", "doi(gt)|ngón tay", "tabl(e)|cái bàn",
  "ru(e)|con phố", "ami(e)|bạn gái", "port(e)|cửa ra vào", "(h)eureu(x)|hạnh phúc", "œu(fs)|những quả trứng",
  "il(s) parl(ent)|họ nói", "ell(es) chant(ent)|các cô ấy hát", "lai(t)|sữa", "mai(s)|nhưng", "tou(t)|tất cả",
  "souven(t)|thường xuyên", "enfan(t)|đứa trẻ", "blan(c)|màu trắng", "se(p)t|bảy", "nor(d)|phía bắc",
  "sac|cái túi", "mer|biển", "neuf|chín", "sel|muối", "avec|cùng với", "chef|đầu bếp", "bonjour|xin chào",
  "lac|cái hồ", "sud|phía nam", "(h)uit|tám", "(h)iver|mùa đông", "parc|công viên", "avril|tháng tư"
];

// ---------- Nghe phân biệt ----------

// Mỗi nhóm: [các từ (không đồng âm với nhau), nghĩa từng từ, điểm cần phân biệt].
const MINIMAL_PAIRS = [
  [["rue", "roue"], ["con phố", "bánh xe"], "/y/ (u) – /u/ (ou)"],
  [["tu", "tout"], ["bạn", "tất cả"], "/y/ (u) – /u/ (ou)"],
  [["vu", "vous"], ["đã thấy", "các bạn"], "/y/ (u) – /u/ (ou)"],
  [["dessus", "dessous"], ["bên trên", "bên dưới"], "/y/ (u) – /u/ (ou)"],
  [["pull", "poule"], ["áo len", "gà mái"], "/y/ (u) – /u/ (ou)"],
  [["deux", "doux"], ["hai", "êm, ngọt"], "/ø/ (eu) – /u/ (ou)"],
  [["feu", "fou"], ["lửa", "điên"], "/ø/ (eu) – /u/ (ou)"],
  [["peur", "pour"], ["nỗi sợ", "cho, để"], "/œ/ (eu) – /u/ (ou)"],
  [["cœur", "cour"], ["trái tim", "sân"], "/œ/ (œu) – /u/ (ou)"],
  [["le", "les"], ["(mạo từ số ít)", "(mạo từ số nhiều)"], "/ə/ (e) – /e/ (es)"],
  [["de", "des"], ["của", "vài, những"], "/ə/ (e) – /e/ (es)"],
  [["ce", "ces"], ["này (số ít)", "này (số nhiều)"], "/ə/ (e) – /e/ (es)"],
  [["vin", "vent", "vont"], ["rượu vang", "gió", "(họ) đi"], "/ɛ̃/ (in) – /ɑ̃/ (en) – /ɔ̃/ (on)"],
  [["bain", "banc", "bon"], ["bồn tắm", "ghế dài", "tốt"], "/ɛ̃/ (ain) – /ɑ̃/ (an) – /ɔ̃/ (on)"],
  [["lin", "lent", "long"], ["vải lanh", "chậm", "dài"], "/ɛ̃/ (in) – /ɑ̃/ (en) – /ɔ̃/ (on)"],
  [["chat", "chant"], ["con mèo", "bài hát"], "/a/ – /ɑ̃/ (mũi)"],
  [["sa", "sans"], ["của cô ấy", "không có"], "/a/ – /ɑ̃/ (mũi)"],
  [["beau", "bon"], ["đẹp", "tốt"], "/o/ – /ɔ̃/ (mũi)"],
  [["mot", "mon"], ["từ", "của tôi"], "/o/ – /ɔ̃/ (mũi)"],
  [["un", "une"], ["một (giống đực)", "một (giống cái)"], "âm mũi – không mũi"],
  [["plein", "pleine"], ["đầy (đực)", "đầy (cái)"], "âm mũi – không mũi"],
  [["américain", "américaine"], ["người Mỹ (nam)", "người Mỹ (nữ)"], "âm mũi – không mũi"],
  [["italien", "italienne"], ["người Ý (nam)", "người Ý (nữ)"], "âm mũi – không mũi"],
  [["poisson", "poison"], ["con cá", "chất độc"], "/s/ (ss) – /z/ (s)"],
  [["dessert", "désert"], ["món tráng miệng", "sa mạc"], "/s/ (ss) – /z/ (s)"],
  [["coussin", "cousin"], ["cái gối", "anh em họ"], "/s/ (ss) – /z/ (s)"],
  [["cache", "cage"], ["chỗ giấu", "cái lồng"], "/ʃ/ (ch) – /ʒ/ (g)"],
  [["bouche", "bouge"], ["cái miệng", "cử động"], "/ʃ/ (ch) – /ʒ/ (g)"],
  [["fil", "fille"], ["sợi chỉ", "con gái"], "/l/ – /j/ (ill)"]
];

// ---------- Nối âm ----------

// [từ trước, từ sau, âm nối ("z" | "t" | "n" | "v" | "" = không nối), nghĩa, giải thích]
const LIAISON_ITEMS = [
  ["les", "amis", "z", "những người bạn", "s cuối của mạo từ đọc /z/ trước nguyên âm."],
  ["des", "enfants", "z", "những đứa trẻ", "s cuối của mạo từ đọc /z/ trước nguyên âm."],
  ["vous", "avez", "z", "các bạn có", "Đại từ + động từ: bắt buộc nối."],
  ["nous", "allons", "z", "chúng tôi đi", "Đại từ + động từ: bắt buộc nối."],
  ["ils", "ont", "z", "họ có", "ils ont /ilz‿ɔ̃/ khác ils sont /il sɔ̃/."],
  ["deux", "heures", "z", "hai giờ", "x cuối đọc /z/ khi nối; h câm nên vẫn nối."],
  ["trois", "ans", "z", "ba tuổi", "s cuối của số đếm đọc /z/ trước nguyên âm."],
  ["mes", "amis", "z", "các bạn của tôi", "Tính từ sở hữu + danh từ: bắt buộc nối."],
  ["chez", "elle", "z", "ở nhà cô ấy", "z cuối đọc lại khi nối."],
  ["petit", "ami", "t", "bạn trai", "Tính từ đứng trước danh từ: nối."],
  ["c'est", "un", "t", "đó là một", "c'est + nguyên âm: thường nối /t/."],
  ["grand", "homme", "t", "vĩ nhân", "d cuối khi nối đọc thành /t/."],
  ["quand", "il", "t", "khi anh ấy", "d của quand khi nối đọc /t/."],
  ["vingt", "ans", "t", "hai mươi tuổi", "t cuối của vingt được đọc khi nối."],
  ["comment", "allez-vous", "t", "ông/bà khoẻ không", "Cụm cố định: comment‿allez-vous."],
  ["un", "ami", "n", "một người bạn", "un giữ âm mũi và thêm /n/: /ɛ̃n‿ami/."],
  ["on", "a", "n", "người ta có", "on + động từ: nối /n/."],
  ["en", "avion", "n", "bằng máy bay", "en + nguyên âm: nối /n/."],
  ["mon", "ami", "n", "bạn của tôi", "Tính từ sở hữu: nối /n/."],
  ["bon", "appétit", "n", "chúc ngon miệng", "bon trước nguyên âm mất âm mũi: /bɔn‿apeti/."],
  ["neuf", "heures", "v", "chín giờ", "Trường hợp đặc biệt: f của neuf đọc /v/ trước heures, ans."],
  ["neuf", "ans", "v", "chín tuổi", "Trường hợp đặc biệt: f của neuf đọc /v/ trước heures, ans."],
  ["et", "elle", "", "và cô ấy", "Không bao giờ nối sau et."],
  ["les", "héros", "", "những người hùng", "h của héros là h \"bật hơi\" (h aspiré): cấm nối."],
  ["des", "haricots", "", "đậu cô-ve", "h aspiré: cấm nối và cấm nuốt âm."],
  ["en", "haut", "", "ở trên", "h aspiré: cấm nối."],
  ["les", "onze", "", "mười một (người/cái)", "Trước số onze không nối."],
  ["un étudiant", "anglais", "", "một sinh viên người Anh", "Danh từ số ít + tính từ: không nối."]
];

// ---------- Chữ → cách đọc ----------

// Chiều ngược của bảng âm: nhìn chữ (theo vị trí) → đọc thế nào. Dùng cho tab "Chữ → âm" và bài "Đọc chữ".
// Nhóm: [id, tên, ghi chú, [dòng]]. Dòng: [chữ, khi nào, IPA ("∅" = câm), đọc gần đúng, mẹo, [ví dụ], họ?].
// Mỗi ví dụ có đúng một cặp {} bao phần được đọc bằng IPA của dòng. "họ" gom các dòng hay nhầm với nhau
// để làm đáp án nhiễu (mặc định là id nhóm).
const FR_SPELLING = [
  ["a", "Chữ A", "a đứng một mình gần như luôn đọc \"a\". Cần để ý khi a ghép với chữ khác.", [
    ["a, à, â", "đứng riêng", "a", "a", "â đọc như a.", ["ch{a}t|con mèo", "l{à}|ở đó", "g{â}teau|bánh ngọt", "s{a}c|cái túi"]],
    ["ai, aî", "mọi vị trí", "ɛ", "e", "Không đọc \"ai\". Riêng j'ai và đuôi -ai của động từ (parlerai) thường đọc /e/.", ["l{ai}t|sữa", "m{ai}s|nhưng", "fr{ai}se|dâu tây", "conn{aî}tre|biết"]],
    ["au", "mọi vị trí", "o", "ô", "Không đọc \"ao\". Trước r đọc /ɔ/: restaurant, Paul.", ["{au}to|ô tô", "ch{au}d|nóng", "j{au}ne|màu vàng"]],
    ["ay", "trước nguyên âm", "ɛj", "e + y", "y giữa hai nguyên âm = hai chữ i: crayon = \"crai-ion\".", ["cr{ay}on|bút chì", "p{ay}er|trả tiền", "r{ay}on|kệ, tia"]],
    ["ail, aille", "cuối từ", "aj", "ai", "Đây là chỗ hiếm hoi đọc gần \"ai\". l không đọc.", ["trav{ail}|công việc", "p{aille}|rơm", "méd{aille}|huy chương"]],
    ["an, am", "trước phụ âm hoặc cuối từ", "ɑ̃", "ăng (mũi)", "Âm mũi: không chạm lưỡi, không có n/m ở cuối.", ["bl{an}c|màu trắng", "ch{am}bre|căn phòng", "gr{an}d|to", "{an}glais|tiếng Anh"]],
    ["an, ann, am, amm", "trước nguyên âm, hoặc n/m đôi", "an", "a + n (không mũi)", "n/m dính sang âm tiết sau nên đọc rõ, a không mũi: a-ni-mal, a-mi.", ["{an}imal|động vật", "{ann}ée|năm", "c{an}ard|con vịt", "C{an}ada|Ca-na-đa"]]
  ]],
  ["e", "Chữ E", "Chữ khó nhất: cùng một chữ e có thể đọc ơ, ê, e, a hoặc câm. Xem dấu, xem chữ đứng sau.", [
    ["é", "mọi vị trí", "e", "ê", "Miệng dẹt, căng.", ["caf{é}|cà phê", "{é}cole|trường học", "t{é}léphone|điện thoại"]],
    ["è, ê, ë", "mọi vị trí", "ɛ", "e", "Miệng mở hơn é.", ["m{è}re|mẹ", "t{ê}te|cái đầu", "f{ê}te|lễ hội", "No{ë}l|Giáng sinh"]],
    ["e", "cuối âm tiết (không dấu, sau nó là 1 phụ âm + nguyên âm)", "ə", "ơ (nhẹ)", "Ngắn, nhẹ; nói nhanh thường nuốt mất: petit → p'tit.", ["l{e}|(mạo từ)", "p{e}tit|nhỏ", "d{e}main|ngày mai", "r{e}garder|nhìn"]],
    ["e, es", "cuối từ nhiều âm tiết", "∅", "câm", "Nhưng phụ âm đứng trước nó thì được đọc: petit /pəti/ → petite /pətit/.", ["ros{e}|hoa hồng", "tabl{e}|cái bàn", "port{e}|cửa ra vào", "pomm{es}|những quả táo"]],
    ["e", "trước 2 phụ âm, hoặc trước phụ âm cuối được đọc", "ɛ", "e", "e + x cũng tính là hai phụ âm (x = ks): texte. Ngoại lệ: dessus, dessous đọc /ə/.", ["m{e}rci|cảm ơn", "b{e}lle|đẹp", "s{e}l|muối", "av{e}c|cùng với", "t{e}xte|văn bản"]],
    ["-er, -ez", "cuối từ (động từ, nghề, từ dài)", "e", "ê", "r, z câm. Ngoại lệ đọc /ɛʁ/: mer, fer, cher, hier, hiver.", ["parl{er}|nói", "mang{er}|ăn", "n{ez}|cái mũi", "ch{ez}|ở nhà (ai)"]],
    ["-es", "trong từ 1 âm tiết: les, des, mes, tes, ses, ces", "e", "ê", "Riêng tu es (bạn là) đọc /ɛ/.", ["l{es}|(mạo từ số nhiều)", "d{es}|vài, những", "m{es}|của tôi (số nhiều)", "c{es}|này (số nhiều)"]],
    ["-et", "cuối từ", "ɛ", "e", "t câm. Riêng từ et (và) đọc /e/.", ["poul{et}|thịt gà", "bill{et}|vé", "jou{et}|đồ chơi"]],
    ["ei", "mọi vị trí", "ɛ", "e", "Không đọc \"ây\".", ["n{ei}ge|tuyết", "s{ei}ze|mười sáu", "b{ei}ge|màu be"]],
    ["eau", "mọi vị trí", "o", "ô", "Ba chữ, một âm.", ["b{eau}|đẹp", "{eau}|nước", "gât{eau}|bánh ngọt", "cad{eau}|món quà"]],
    ["eu, œu", "cuối âm tiết, hoặc trước s/z đọc /z/", "ø", "ơ chu môi (khép)", "Nói \"ê\" rồi chu tròn môi.", ["d{eu}x|hai", "bl{eu}|xanh dương", "j{eu}|trò chơi", "chant{eu}se|nữ ca sĩ", "n{œu}d|nút thắt"]],
    ["eu, œu", "trước phụ âm được đọc (r, f, l, n…)", "œ", "ơ chu môi (mở)", "Như /ø/ nhưng miệng mở hơn.", ["p{eu}r|nỗi sợ", "fl{eu}r|bông hoa", "s{œu}r|chị/em gái", "n{eu}f|chín", "j{eu}ne|trẻ"]],
    ["eil, eille", "cuối từ", "ɛj", "e + y", "l, ll không đọc, thành âm y lướt.", ["sol{eil}|mặt trời", "ab{eille}|con ong", "bout{eille}|cái chai"]],
    ["euil, euille, œil, ueil", "cuối từ", "œj", "ơi (chu môi)", "Sau c, g viết ueil (để giữ âm /k/, /g/): accueil.", ["faut{euil}|ghế bành", "f{euille}|lá cây", "{œil}|con mắt", "acc{ueil}|sự đón tiếp"]],
    ["en, em", "trước phụ âm hoặc cuối từ", "ɑ̃", "ăng (mũi)", "Đọc giống an: en = an, temps = tan. Không đọc \"en\".", ["{en}fant|đứa trẻ", "t{em}ps|thời gian", "v{en}t|gió", "{en}core|lại, vẫn"]],
    ["en", "sau i, é, y (-ien, -éen, -yen) và trong examen", "ɛ̃", "anh (mũi)", "Ngoại lệ đọc /ɑ̃/: client, science, patient (vì -ent / -ence).", ["bi{en}|tốt, giỏi", "chi{en}|con chó", "europé{en}|thuộc châu Âu", "moy{en}|phương tiện", "exam{en}|kỳ thi"]],
    ["-ent", "cuối động từ số nhiều (ils, elles)", "∅", "câm", "Danh từ, trạng từ thì -ent đọc /ɑ̃/: souvent, moment, dent.", ["ils parl{ent}|họ nói", "elles chant{ent}|các cô ấy hát", "ils aim{ent}|họ thích"]],
    ["e (trong emm, enn)", "femme, -emment, solennel", "a", "a", "Một nhóm nhỏ: e đọc /a/. Gặp đuôi -emment luôn đọc /amɑ̃/.", ["f{e}mme|phụ nữ", "évid{e}mment|tất nhiên", "sol{e}nnel|trang trọng"]]
  ]],
  ["i", "Chữ I, Y", "i, y thường đọc \"i\", nhưng đứng trước nguyên âm thì lướt thành \"y\".", [
    ["i, î, ï, y", "đứng riêng", "i", "i", "Căng môi như i tiếng Việt.", ["l{i}t|cái giường", "{î}le|hòn đảo", "ma{ï}s|ngô", "st{y}lo|cái bút"]],
    ["i, y", "trước nguyên âm", "j", "y (lướt)", "Lướt nhanh sang nguyên âm sau: piano = \"pya-nô\". Sau hai phụ âm (cr, pl…) đọc rõ i + y: crier.", ["p{i}ano|đàn piano", "p{i}ed|bàn chân", "v{i}ande|thịt", "{y}eux|đôi mắt"]],
    ["ill", "sau phụ âm", "ij", "i + y", "ll không đọc l. Ngoại lệ đọc /il/: ville, mille, village, tranquille.", ["f{ill}e|con gái", "fam{ill}e|gia đình", "b{ill}et|vé"]],
    ["il", "cuối từ, sau phụ âm", "il", "il", "Ở đây l được đọc. Ngoại lệ câm l: gentil, outil.", ["f{il}|sợi chỉ", "avr{il}|tháng tư", "c{il}|lông mi"]],
    ["in, im, yn, ym", "trước phụ âm hoặc cuối từ", "ɛ̃", "anh (mũi)", "Không đọc \"in\". im trước b, p: simple.", ["v{in}|rượu vang", "jard{in}|khu vườn", "s{im}ple|đơn giản", "s{ym}pa|dễ mến"]],
    ["in, inn, im, imm", "trước nguyên âm, hoặc n/m đôi", "in", "i + n (không mũi)", "n/m dính sang âm tiết sau: ci-né-ma, i-mage.", ["c{in}éma|rạp chiếu phim", "f{in}e|mỏng (giống cái)", "{im}age|hình ảnh", "{imm}euble|toà nhà"]]
  ]],
  ["o", "Chữ O", "o đọc ô hay o tuỳ âm tiết đóng hay mở; o ghép với i, u, n thành âm khác hẳn.", [
    ["o, ô", "cuối âm tiết, trước phụ âm câm, trước s đọc /z/; ô ở mọi vị trí", "o", "ô", "Môi tròn, khép.", ["vél{o}|xe đạp", "h{ô}tel|khách sạn", "m{o}t|từ", "r{o}se|hoa hồng", "gr{o}s|to, béo"]],
    ["o", "trước phụ âm được đọc", "ɔ", "o", "Miệng mở tròn như \"o\" tiếng Việt.", ["p{o}rte|cửa ra vào", "p{o}mme|quả táo", "b{o}l|cái bát", "{o}range|quả cam"]],
    ["oi, oî", "mọi vị trí", "wa", "oa", "Không bao giờ đọc \"oi\".", ["m{oi}|tôi", "tr{oi}s|ba", "b{oî}te|cái hộp"]],
    ["oy", "trước nguyên âm", "waj", "oa + y", "y = hai chữ i: voyage = \"voi-iage\".", ["v{oy}age|chuyến đi", "n{oy}au|hạt quả", "empl{oy}é|nhân viên"]],
    ["ou, où, oû", "trước phụ âm hoặc cuối từ", "u", "u", "Không đọc \"ô-u\".", ["v{ou}s|các bạn, ngài", "{où}|ở đâu", "g{oû}t|vị", "r{ou}ge|màu đỏ"]],
    ["ou", "trước nguyên âm", "w", "u lướt (w)", "Lướt nhanh sang nguyên âm sau: oui = \"uy\".", ["{ou}i|vâng", "j{ou}er|chơi", "l{ou}er|thuê"]],
    ["ouille, ouill", "mọi vị trí", "uj", "u + y", "ll không đọc l.", ["gren{ouille}|con ếch", "br{ouill}ard|sương mù"]],
    ["oin", "mọi vị trí", "wɛ̃", "oanh (mũi)", "oi + n: không phải \"oa\" + n.", ["l{oin}|xa", "p{oin}t|điểm", "c{oin}|góc"]],
    ["on, om", "trước phụ âm hoặc cuối từ", "ɔ̃", "ông (mũi)", "Không đọc \"on\". om trước b, p.", ["b{on}|tốt, ngon", "n{om}|tên", "mais{on}|ngôi nhà", "p{on}t|cây cầu"]],
    ["on, onn, om, omm", "trước nguyên âm, hoặc n/m đôi", "ɔn", "o + n (không mũi)", "omm đọc /ɔm/: comme, pomme.", ["b{onn}e|tốt (giống cái)", "t{onn}e|tấn", "téléph{on}e|điện thoại", "s{onn}er|reo chuông"]]
  ]],
  ["u", "Chữ U", "u kiểu Pháp là âm /y/: chu môi như \"u\", lưỡi như \"i\". \"u\" tiếng Việt thì viết ou.", [
    ["u, û", "đứng riêng", "y", "uy (chu môi)", "Đừng đọc thành \"u\".", ["t{u}|bạn (ngôi thứ 2)", "r{u}e|con phố", "s{û}r|chắc chắn", "m{u}r|bức tường"]],
    ["u", "trước nguyên âm (ui, ua, ue…)", "ɥ", "uy lướt", "/y/ lướt rất nhanh sang nguyên âm sau.", ["n{u}it|đêm", "fr{u}it|trái cây", "n{u}age|đám mây", "l{u}i|anh ấy"]],
    ["u (trong qu, gu)", "sau q; sau g trước e, i", "∅", "câm", "u chỉ để giữ âm /k/, /g/.", ["q{u}atre|bốn", "g{u}itare|đàn ghi-ta", "lang{u}e|cái lưỡi", "q{u}i|ai"]],
    ["un, um", "trước phụ âm hoặc cuối từ", "ɛ̃", "anh (mũi)", "Nay phần lớn người Pháp đọc như in; một số vùng đọc /œ̃/.", ["{un}|một", "l{un}di|thứ hai", "parf{um}|nước hoa", "br{un}|màu nâu"]],
    ["un, um", "trước nguyên âm", "yn", "uy + n (không mũi)", "Vì vậy un /ɛ̃/ ≠ une /yn/.", ["{un}e|một (giống cái)", "l{un}e|mặt trăng", "pl{um}e|lông vũ"]],
    ["-um", "cuối từ gốc La-tinh", "ɔm", "om", "Không phải âm mũi.", ["alb{um}|an-bum", "maxim{um}|tối đa", "aquari{um}|bể cá"]],
    ["uy", "trước nguyên âm", "ɥij", "uy + y", "y = hai chữ i.", ["ess{uy}er|lau", "t{uy}au|ống"]]
  ]],
  ["c", "Phụ âm", "Phần lớn phụ âm đọc như tiếng Việt. Đây là những chữ đổi cách đọc theo chữ đứng sau.", [
    ["c", "trước a, o, u hoặc phụ âm", "k", "c", "", ["{c}afé|cà phê", "{c}lasse|lớp học", "é{c}ole|trường học"], "c"],
    ["c, ç", "c trước e, i, y; ç ở mọi vị trí", "s", "x", "Dấu móc ç để đọc /s/ trước a, o, u.", ["{c}inéma|rạp chiếu phim", "mer{c}i|cảm ơn", "gar{ç}on|cậu bé", "{c}ent|một trăm"], "c"],
    ["cc", "trước e, i", "ks", "ks", "cc trước a, o, u đọc /k/: accord.", ["a{cc}ent|giọng nói", "a{cc}ident|tai nạn", "su{cc}ès|thành công"], "c"],
    ["ch", "phần lớn các từ", "ʃ", "s uốn lưỡi (sh)", "", ["{ch}at|con mèo", "{ch}ocolat|sô-cô-la", "va{ch}e|con bò"], "c"],
    ["ch", "một số từ gốc Hy Lạp", "k", "c", "Hay gặp trong từ khoa học, âm nhạc.", ["{ch}orale|dàn hợp xướng", "or{ch}estre|dàn nhạc", "te{ch}nique|kỹ thuật"], "c"],
    ["g, gu", "g trước a, o, u hoặc phụ âm; gu trước e, i", "ɡ", "g", "u trong gu câm.", ["{g}are|nhà ga", "{g}oût|vị", "{g}lace|kem, băng", "{gu}erre|chiến tranh"], "g"],
    ["g, ge, j", "g trước e, i, y; ge trước a, o; j ở mọi vị trí", "ʒ", "gi (chu môi)", "e trong ge câm, chỉ để đọc /ʒ/: pigeon.", ["rou{g}e|màu đỏ", "{g}irafe|hươu cao cổ", "pi{ge}on|chim bồ câu", "{j}our|ngày"], "g"],
    ["gn", "mọi vị trí", "ɲ", "nh", "", ["monta{gn}e|núi", "ga{gn}er|thắng", "li{gn}e|đường kẻ"], "g"],
    ["h", "mọi vị trí", "∅", "câm", "Có \"h bật hơi\" (h aspiré) vẫn câm nhưng cấm nối âm: les héros.", ["{h}ôtel|khách sạn", "{h}omme|đàn ông", "{h}eure|giờ"], "h"],
    ["ph", "mọi vị trí", "f", "ph", "Hai chữ, một âm.", ["{ph}oto|bức ảnh", "télé{ph}one|điện thoại", "{ph}armacie|hiệu thuốc"], "p"],
    ["th", "mọi vị trí", "t", "t", "h câm, không bật hơi như tiếng Anh.", ["{th}é|trà", "{th}éâtre|nhà hát", "ma{th}s|môn toán"], "p"],
    ["qu, -que", "mọi vị trí", "k", "c", "u (và e cuối) câm.", ["{qu}and|khi", "{qu}estion|câu hỏi", "musi{qu}e|âm nhạc"], "p"],
    ["s, ss, sc", "s đầu từ hoặc cạnh phụ âm; ss; sc trước e, i", "s", "x", "Muốn đọc /s/ giữa hai nguyên âm phải viết ss.", ["{s}alut|chào", "poi{ss}on|con cá", "pen{s}er|nghĩ", "{sc}ience|khoa học", "pi{sc}ine|bể bơi"], "s"],
    ["s, z", "s giữa hai nguyên âm; z", "z", "d (giọng Bắc)", "poison (chất độc) ≠ poisson (cá).", ["mai{s}on|ngôi nhà", "ro{s}e|hoa hồng", "cou{s}in|anh em họ", "{z}éro|số không"], "s"],
    ["t", "trong -tion, -tie, -tial, -tience", "s", "x", "Sau s vẫn đọc /t/: question. Một số từ đọc /t/: amitié, partie.", ["na{t}ion|quốc gia", "atten{t}ion|chú ý", "pa{t}ience|kiên nhẫn"], "t"],
    ["w", "từ mượn tiếng Anh", "w", "u lướt (w)", "Từ gốc Đức đọc /v/: wagon.", ["{w}eek-end|cuối tuần", "ki{w}i|quả kiwi", "{w}ifi|wifi"], "w"],
    ["x", "phần lớn vị trí", "ks", "ks", "", ["ta{x}i|tắc-xi", "te{x}te|văn bản", "lu{x}e|xa xỉ"], "x"],
    ["x (trong ex)", "ex + nguyên âm", "ɡz", "gz", "", ["e{x}emple|ví dụ", "e{x}amen|kỳ thi", "e{x}ercice|bài tập"], "x"],
    ["x", "six, dix đứng một mình; soixante", "s", "x", "six, dix trước danh từ bắt đầu bằng phụ âm thì x câm: six livres.", ["si{x}|sáu", "di{x}|mười", "soi{x}ante|sáu mươi"], "x"],
    ["x", "trong số thứ tự: deuxième, sixième, dixième", "z", "d (giọng Bắc)", "", ["deu{x}ième|thứ hai", "si{x}ième|thứ sáu", "di{x}ième|thứ mười"], "x"]
  ]],
  ["end", "Phụ âm cuối từ", "Phụ âm cuối thường câm. Trừ c, r, f, l (nhớ: CaReFuL) thường được đọc.", [
    ["d, t, s, x, z, p, g", "cuối từ", "∅", "câm", "Thêm e câm phía sau thì phụ âm lại được đọc: grand → grande.", ["gran{d}|to", "peti{t}|nhỏ", "Pari{s}|Pa-ri", "tro{p}|quá", "pri{x}|giá", "lon{g}|dài"]],
    ["c", "cuối từ", "k", "c", "Ngoại lệ câm: blanc, tabac, estomac.", ["sa{c}|cái túi", "ave{c}|cùng với", "la{c}|cái hồ"]],
    ["f", "cuối từ", "f", "ph", "Ngoại lệ: œufs, bœufs (số nhiều) câm f.", ["neu{f}|chín", "che{f}|đầu bếp", "œu{f}|quả trứng"]],
    ["l", "cuối từ", "l", "l", "Ngoại lệ câm: gentil, outil.", ["se{l}|muối", "ba{l}|vũ hội", "ma{l}|đau"]],
    ["r", "cuối từ (trừ đuôi -er)", "ʁ", "r họng", "-er của động từ câm r: parler.", ["mu{r}|bức tường", "fleu{r}|bông hoa", "bonjou{r}|xin chào", "me{r}|biển"]]
  ]]
];

// ---------- Đọc riêng từng âm ----------

// TTS không đọc được IPA, nên mỗi âm gắn với một chữ Pháp ngắn đọc ra đúng âm đó (ưu tiên từ có thật).
// Phụ âm, bán nguyên âm không đứng một mình được: đọc kèm nguyên âm, ghi chú ở phần tử thứ 2.
// [chữ đưa cho TTS, ghi chú?]. IPA không có ở đây thì nút nghe đọc từ ví dụ đầu tiên.
const SOUND_SAY = {
  // Nguyên âm miệng
  "a": ["ah"], "ə": ["e"], "e": ["et"], "ɛ": ["est"], "i": ["i"], "ɔ": ["os", "kèm s"], "o": ["eau"],
  "y": ["u"], "u": ["où"], "ø": ["eux"], "œ": ["œuf", "kèm f"], "wa": ["oie"],
  // Nguyên âm mũi
  "ɑ̃": ["en"], "ɔ̃": ["on"], "ɛ̃": ["hein"], "jɛ̃": ["bien", "kèm b"], "wɛ̃": ["oint"],
  // Bán nguyên âm, vần
  "j": ["ya", "kèm a"], "ɥi": ["huis"], "ɥ": ["huis", "kèm i"], "w": ["oui", "kèm i"],
  "aj": ["aïe"], "œj": ["œil"], "il": ["il"], "an": ["âne"], "yn": ["une"], "ɔm": ["homme"], "uj": ["ouille"],
  "ɔn": ["bonne", "kèm b"], "ij": ["fille", "kèm f"], "ɛj": ["paye", "kèm p"], "waj": ["voyage", "trong từ"],
  "in": ["fine", "kèm f"], "ɥij": ["tuyau", "trong từ"],
  // Phụ âm: đọc kèm a
  "b": ["ba", "kèm a"], "d": ["da", "kèm a"], "f": ["fa", "kèm a"], "ɡ": ["gars", "kèm a"], "k": ["cas", "kèm a"],
  "l": ["la", "kèm a"], "m": ["ma", "kèm a"], "n": ["na", "kèm a"], "p": ["pas", "kèm a"], "ʁ": ["rat", "kèm a"],
  "s": ["ça", "kèm a"], "t": ["ta", "kèm a"], "v": ["va", "kèm a"], "z": ["za", "kèm a"], "ʒ": ["ja", "kèm a"],
  "ʃ": ["chat", "kèm a"], "ɲ": ["gna", "kèm a"], "ks": ["axe", "kèm a"], "ɡz": ["exa", "kèm e, a"]
};
