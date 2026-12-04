// Vocabulary of HSK Standard Course 1 (HSK标准教程 1), lesson by lesson.
// Each word: [hanzi, pinyin (syllables separated by spaces), Vietnamese meaning, Hán Việt, accepted alternatives]
// Pinyin follows the textbook (incl. 一/不 sandhi as printed); citation tones are accepted too.
const HSK_LESSONS = [
  {
    id: "l1", no: 1, title: "你好", titleVi: "Xin chào",
    words: [
      ["你", "nǐ", "bạn, anh, chị", "nhĩ"],
      ["好", "hǎo", "tốt, hay, khỏe", "hảo"],
      ["你好", "nǐ hǎo", "xin chào", "nhĩ hảo"],
      ["您", "nín", "ngài, ông, bà (kính trọng)", "nâm"],
      ["你们", "nǐ men", "các bạn", "nhĩ môn"],
      ["对不起", "duì bu qǐ", "xin lỗi", "đối bất khởi", ["duì bù qǐ"]],
      ["没关系", "méi guān xi", "không sao", "một quan hệ", ["méi guān xì"]]
    ]
  },
  {
    id: "l2", no: 2, title: "谢谢你", titleVi: "Cảm ơn bạn",
    words: [
      ["谢谢", "xiè xie", "cảm ơn", "tạ tạ"],
      ["不", "bù", "không", "bất", ["bú"]],
      ["不客气", "bú kè qi", "đừng khách sáo, không có gì", "bất khách khí", ["bù kè qi", "bú kè qì", "bù kè qì"]],
      ["再见", "zài jiàn", "tạm biệt", "tái kiến"]
    ]
  },
  {
    id: "l3", no: 3, title: "你叫什么名字？", titleVi: "Bạn tên là gì?",
    words: [
      ["叫", "jiào", "gọi; tên là", "khiếu"],
      ["什么", "shén me", "cái gì", "thập ma"],
      ["名字", "míng zi", "tên", "danh tự", ["míng zì"]],
      ["我", "wǒ", "tôi", "ngã"],
      ["是", "shì", "là", "thị"],
      ["老师", "lǎo shī", "thầy giáo, cô giáo", "lão sư"],
      ["吗", "ma", "không? (trợ từ nghi vấn)", "ma"],
      ["学生", "xué sheng", "học sinh, sinh viên", "học sinh", ["xué shēng"]],
      ["人", "rén", "người", "nhân"],
      ["中国", "Zhōng guó", "Trung Quốc", "Trung Quốc"],
      ["美国", "Měi guó", "nước Mỹ", "Mỹ Quốc"]
    ]
  },
  {
    id: "l4", no: 4, title: "她是我的汉语老师", titleVi: "Cô ấy là cô giáo tiếng Hán của tôi",
    words: [
      ["她", "tā", "cô ấy, bà ấy", "tha"],
      ["谁", "shéi", "ai", "thùy", ["shuí"]],
      ["的", "de", "của (trợ từ kết cấu)", "đích"],
      ["汉语", "Hàn yǔ", "tiếng Hán", "Hán ngữ"],
      ["哪", "nǎ", "nào", "na", ["něi"]],
      ["国", "guó", "nước, quốc gia", "quốc"],
      ["呢", "ne", "thì sao? còn…? (trợ từ)", "ni"],
      ["他", "tā", "anh ấy, ông ấy", "tha"],
      ["同学", "tóng xué", "bạn học", "đồng học"],
      ["朋友", "péng you", "bạn bè", "bằng hữu"]
    ]
  },
  {
    id: "l5", no: 5, title: "她女儿今年二十岁", titleVi: "Con gái cô ấy năm nay hai mươi tuổi",
    words: [
      ["家", "jiā", "nhà; gia đình", "gia"],
      ["有", "yǒu", "có", "hữu"],
      ["口", "kǒu", "khẩu (lượng từ chỉ người trong nhà); miệng", "khẩu"],
      ["女儿", "nǚ ér", "con gái", "nữ nhi"],
      ["几", "jǐ", "mấy (số nhỏ)", "kỉ"],
      ["岁", "suì", "tuổi", "tuế"],
      ["了", "le", "rồi (trợ từ)", "liễu"],
      ["今年", "jīn nián", "năm nay", "kim niên"],
      ["多", "duō", "nhiều; bao (nhiêu)", "đa"],
      ["大", "dà", "to, lớn; (tuổi) lớn", "đại"]
    ]
  },
  {
    id: "l6", no: 6, title: "我会说汉语", titleVi: "Tôi biết nói tiếng Hán",
    words: [
      ["会", "huì", "biết (làm); sẽ", "hội"],
      ["说", "shuō", "nói", "thuyết"],
      ["妈妈", "mā ma", "mẹ", "ma ma"],
      ["菜", "cài", "món ăn; rau", "thái"],
      ["很", "hěn", "rất", "ngận"],
      ["好吃", "hǎo chī", "ngon", "hảo ngật"],
      ["做", "zuò", "làm", "tố"],
      ["写", "xiě", "viết", "tả"],
      ["汉字", "Hàn zì", "chữ Hán", "Hán tự"],
      ["字", "zì", "chữ", "tự"],
      ["怎么", "zěn me", "thế nào, làm sao", "chẩm ma"],
      ["读", "dú", "đọc", "độc"]
    ]
  },
  {
    id: "l7", no: 7, title: "今天几号？", titleVi: "Hôm nay ngày mấy?",
    words: [
      ["请", "qǐng", "mời; xin (vui lòng)", "thỉnh"],
      ["问", "wèn", "hỏi", "vấn"],
      ["今天", "jīn tiān", "hôm nay", "kim thiên"],
      ["号", "hào", "ngày (trong tháng); số", "hiệu"],
      ["月", "yuè", "tháng", "nguyệt"],
      ["星期", "xīng qī", "tuần; thứ", "tinh kì"],
      ["昨天", "zuó tiān", "hôm qua", "tạc thiên"],
      ["明天", "míng tiān", "ngày mai", "minh thiên"],
      ["去", "qù", "đi", "khứ"],
      ["学校", "xué xiào", "trường học", "học hiệu"],
      ["看", "kàn", "xem, nhìn", "khán"],
      ["书", "shū", "sách", "thư"]
    ]
  },
  {
    id: "l8", no: 8, title: "我想喝茶", titleVi: "Tôi muốn uống trà",
    words: [
      ["想", "xiǎng", "muốn; nhớ; nghĩ", "tưởng"],
      ["喝", "hē", "uống", "hát"],
      ["茶", "chá", "trà", "trà"],
      ["吃", "chī", "ăn", "ngật"],
      ["米饭", "mǐ fàn", "cơm", "mễ phạn"],
      ["下午", "xià wǔ", "buổi chiều", "hạ ngọ"],
      ["商店", "shāng diàn", "cửa hàng", "thương điếm"],
      ["买", "mǎi", "mua", "mãi"],
      ["个", "gè", "cái, chiếc (lượng từ chung)", "cá", ["ge"]],
      ["杯子", "bēi zi", "cái cốc", "bôi tử"],
      ["这", "zhè", "này, đây", "giá", ["zhèi"]],
      ["多少", "duō shao", "bao nhiêu", "đa thiểu", ["duō shǎo"]],
      ["钱", "qián", "tiền", "tiền"],
      ["块", "kuài", "đồng (tiền); miếng", "khối"],
      ["那", "nà", "kia, đó", "na", ["nèi"]]
    ]
  },
  {
    id: "l9", no: 9, title: "你儿子在哪儿工作？", titleVi: "Con trai bạn làm việc ở đâu?",
    words: [
      ["小", "xiǎo", "nhỏ", "tiểu"],
      ["猫", "māo", "con mèo", "miêu"],
      ["在", "zài", "ở, tại; đang", "tại"],
      ["那儿", "nàr", "ở đó", "na nhi", ["nà ér"]],
      ["狗", "gǒu", "con chó", "cẩu"],
      ["椅子", "yǐ zi", "cái ghế", "ỷ tử"],
      ["下面", "xià miàn", "bên dưới", "hạ diện", ["xià mian"]],
      ["哪儿", "nǎr", "ở đâu", "na nhi", ["nǎ ér"]],
      ["工作", "gōng zuò", "làm việc; công việc", "công tác"],
      ["儿子", "ér zi", "con trai", "nhi tử"],
      ["医院", "yī yuàn", "bệnh viện", "y viện"],
      ["医生", "yī shēng", "bác sĩ", "y sinh"],
      ["爸爸", "bà ba", "bố", "bá bá"]
    ]
  },
  {
    id: "l10", no: 10, title: "我能坐这儿吗？", titleVi: "Tôi ngồi đây được không?",
    words: [
      ["桌子", "zhuō zi", "cái bàn", "trác tử"],
      ["上", "shàng", "trên", "thượng"],
      ["电脑", "diàn nǎo", "máy tính", "điện não"],
      ["和", "hé", "và", "hòa"],
      ["本", "běn", "quyển (lượng từ của sách)", "bản"],
      ["里", "lǐ", "trong", "lí"],
      ["前面", "qián miàn", "phía trước", "tiền diện", ["qián mian"]],
      ["后面", "hòu miàn", "phía sau", "hậu diện", ["hòu mian"]],
      ["这儿", "zhèr", "ở đây", "giá nhi", ["zhè ér"]],
      ["没有", "méi yǒu", "không có; chưa", "một hữu"],
      ["能", "néng", "có thể", "năng"],
      ["坐", "zuò", "ngồi; đi (xe)", "tọa"]
    ]
  },
  {
    id: "l11", no: 11, title: "现在几点？", titleVi: "Bây giờ là mấy giờ?",
    words: [
      ["现在", "xiàn zài", "bây giờ", "hiện tại"],
      ["点", "diǎn", "giờ (lúc mấy giờ)", "điểm"],
      ["分", "fēn", "phút", "phân"],
      ["中午", "zhōng wǔ", "buổi trưa", "trung ngọ"],
      ["吃饭", "chī fàn", "ăn cơm", "ngật phạn"],
      ["时候", "shí hou", "lúc, khi", "thời hậu"],
      ["回", "huí", "về", "hồi"],
      ["我们", "wǒ men", "chúng tôi, chúng ta", "ngã môn"],
      ["电影", "diàn yǐng", "phim", "điện ảnh"],
      ["住", "zhù", "sống, ở", "trú"],
      ["前", "qián", "trước", "tiền"],
      ["北京", "Běi jīng", "Bắc Kinh", "Bắc Kinh"]
    ]
  },
  {
    id: "l12", no: 12, title: "明天天气怎么样？", titleVi: "Thời tiết ngày mai thế nào?",
    words: [
      ["天气", "tiān qì", "thời tiết", "thiên khí"],
      ["怎么样", "zěn me yàng", "ra sao, thế nào", "chẩm ma dạng"],
      ["太", "tài", "quá", "thái"],
      ["热", "rè", "nóng", "nhiệt"],
      ["冷", "lěng", "lạnh", "lãnh"],
      ["下雨", "xià yǔ", "mưa", "hạ vũ"],
      ["小姐", "xiǎo jiě", "cô (gái trẻ)", "tiểu thư"],
      ["来", "lái", "đến", "lai"],
      ["身体", "shēn tǐ", "sức khỏe, cơ thể", "thân thể"],
      ["爱", "ài", "yêu", "ái"],
      ["些", "xiē", "một vài, một số", "ta"],
      ["水果", "shuǐ guǒ", "hoa quả", "thủy quả"],
      ["水", "shuǐ", "nước", "thủy"]
    ]
  },
  {
    id: "l13", no: 13, title: "他在学做中国菜呢", titleVi: "Anh ấy đang học nấu món Trung Quốc",
    words: [
      ["喂", "wèi", "a lô (khi nghe điện thoại)", "uy", ["wéi"]],
      ["也", "yě", "cũng", "dã"],
      ["学习", "xué xí", "học tập", "học tập"],
      ["上午", "shàng wǔ", "buổi sáng", "thượng ngọ"],
      ["睡觉", "shuì jiào", "ngủ", "thụy giác"],
      ["电视", "diàn shì", "ti vi", "điện thị"],
      ["喜欢", "xǐ huan", "thích", "hỉ hoan"],
      ["给", "gěi", "cho, đưa; gửi cho", "cấp"],
      ["打电话", "dǎ diàn huà", "gọi điện thoại", "đả điện thoại"],
      ["吧", "ba", "nhé, đi (trợ từ đề nghị)", "ba"]
    ]
  },
  {
    id: "l14", no: 14, title: "她买了不少衣服", titleVi: "Cô ấy đã mua không ít quần áo",
    words: [
      ["东西", "dōng xi", "đồ vật", "đông tây"],
      ["一点儿", "yì diǎnr", "một chút", "nhất điểm nhi", ["yī diǎnr", "yì diǎn ér", "yī diǎn ér"]],
      ["苹果", "píng guǒ", "quả táo", "bình quả"],
      ["看见", "kàn jiàn", "nhìn thấy", "khán kiến"],
      ["先生", "xiān sheng", "ông, ngài; chồng", "tiên sinh"],
      ["开", "kāi", "mở; lái (xe)", "khai"],
      ["车", "chē", "xe", "xa"],
      ["回来", "huí lai", "trở về", "hồi lai", ["huí lái"]],
      ["分钟", "fēn zhōng", "phút (khoảng thời gian)", "phân chung"],
      ["后", "hòu", "sau", "hậu"],
      ["衣服", "yī fu", "quần áo", "y phục"],
      ["漂亮", "piào liang", "đẹp", "phiêu lượng"],
      ["啊", "a", "a, à (trợ từ cảm thán)", "a"],
      ["少", "shǎo", "ít", "thiểu"],
      ["这些", "zhè xiē", "những… này", "giá ta", ["zhèi xiē"]],
      ["都", "dōu", "đều", "đô"]
    ]
  },
  {
    id: "l15", no: 15, title: "我是坐飞机来的", titleVi: "Tôi đến bằng máy bay",
    words: [
      ["认识", "rèn shi", "quen biết", "nhận thức", ["rèn shí"]],
      ["年", "nián", "năm", "niên"],
      ["大学", "dà xué", "đại học", "đại học"],
      ["饭店", "fàn diàn", "nhà hàng; khách sạn", "phạn điếm"],
      ["出租车", "chū zū chē", "taxi", "xuất tô xa"],
      ["一起", "yì qǐ", "cùng nhau", "nhất khởi", ["yī qǐ"]],
      ["高兴", "gāo xìng", "vui mừng", "cao hứng"],
      ["听", "tīng", "nghe", "thính"],
      ["飞机", "fēi jī", "máy bay", "phi cơ"]
    ]
  },
  {
    id: "num", no: 0, title: "数字", titleVi: "Bổ sung · Số đếm 0–10",
    words: [
      ["零", "líng", "số không", "linh"],
      ["一", "yī", "một", "nhất", ["yí", "yì"]],
      ["二", "èr", "hai", "nhị"],
      ["三", "sān", "ba", "tam"],
      ["四", "sì", "bốn", "tứ"],
      ["五", "wǔ", "năm", "ngũ"],
      ["六", "liù", "sáu", "lục"],
      ["七", "qī", "bảy", "thất"],
      ["八", "bā", "tám", "bát"],
      ["九", "jiǔ", "chín", "cửu"],
      ["十", "shí", "mười", "thập"]
    ]
  }
];

// ---------- Pinyin ----------
// Chart cells: [label, example hanzi, example pinyin, Vietnamese pronunciation tip]

const PINYIN_TONES = [
  { tone: 1, mark: "ā", name: "Thanh 1", contour: [5, 5], desc: "Cao và ngang đều (55). Giữ giọng cao, không lên không xuống.", vi: "Cao hơn thanh ngang.", examples: [["妈", "mā"], ["八", "bā"], ["衣", "yī"], ["书", "shū"]] },
  { tone: 2, mark: "á", name: "Thanh 2", contour: [3, 5], desc: "Đi lên từ giữa lên cao (35), như khi hỏi lại \"hả?\".", vi: "Gần dấu sắc.", examples: [["麻", "má"], ["拔", "bá"], ["茶", "chá"], ["人", "rén"]] },
  { tone: 3, mark: "ǎ", name: "Thanh 3", contour: [2, 1, 4], desc: "Xuống thấp rồi lên (214). Trong câu thường chỉ đọc phần thấp (21).", vi: "Gần dấu hỏi, trầm.", examples: [["马", "mǎ"], ["把", "bǎ"], ["你", "nǐ"], ["五", "wǔ"]] },
  { tone: 4, mark: "à", name: "Thanh 4", contour: [5, 1], desc: "Rơi mạnh và dứt khoát từ cao xuống thấp (51).", vi: "Rơi dứt khoát, như ra lệnh.", examples: [["骂", "mà"], ["爸", "bà"], ["四", "sì"], ["去", "qù"]] },
  { tone: 5, mark: "a", name: "Thanh nhẹ", contour: null, desc: "Ngắn, nhẹ, không dấu. Cao độ phụ thuộc âm tiết đứng trước.", vi: "Đọc lướt nhẹ.", examples: [["吗", "ma"], ["的", "de"], ["呢", "ne"], ["了", "le"]] }
];

const PINYIN_INITIALS = [
  ["Âm môi", [["b", "玻", "bō", "như p (không bật hơi)"], ["p", "坡", "pō", "p bật hơi"], ["m", "摸", "mō", "như m"], ["f", "佛", "fó", "như ph"]]],
  ["Đầu lưỡi giữa", [["d", "得", "dé", "như t"], ["t", "特", "tè", "th bật hơi"], ["n", "讷", "nè", "như n"], ["l", "勒", "lè", "như l"]]],
  ["Cuống lưỡi", [["g", "哥", "gē", "như c/k"], ["k", "科", "kē", "kh bật hơi"], ["h", "喝", "hē", "như h/kh"]]],
  ["Mặt lưỡi", [["j", "鸡", "jī", "như ch (chi)"], ["q", "七", "qī", "ch bật hơi"], ["x", "西", "xī", "như x"]]],
  ["Uốn lưỡi", [["zh", "知", "zhī", "tr uốn lưỡi"], ["ch", "吃", "chī", "tr uốn lưỡi, bật hơi"], ["sh", "诗", "shī", "s uốn lưỡi"], ["r", "日", "rì", "r uốn lưỡi (gần gi)"]]],
  ["Đầu lưỡi trước", [["z", "资", "zī", "ch đầu lưỡi (dz)"], ["c", "次", "cì", "ts bật hơi"], ["s", "四", "sì", "như x"]]]
];

const PINYIN_FINALS = [
  ["Vận mẫu đơn", [["a", "啊", "ā", "a"], ["o", "喔", "ō", "ô"], ["e", "鹅", "é", "ưa (ơ)"], ["i", "衣", "yī", "i"], ["u", "乌", "wū", "u"], ["ü", "鱼", "yú", "uy (tròn môi)"]]],
  ["Vận mẫu kép", [["ai", "爱", "ài", "ai"], ["ei", "黑", "hēi", "ây"], ["ao", "好", "hǎo", "ao"], ["ou", "欧", "ōu", "âu"], ["ia", "家", "jiā", "ia"], ["ie", "谢", "xiè", "iê"], ["ua", "花", "huā", "oa"], ["uo", "我", "wǒ", "ua (uô)"], ["üe", "月", "yuè", "uê"], ["iao", "要", "yào", "eo"], ["iou → iu", "六", "liù", "iêu"], ["uai", "快", "kuài", "oai"], ["uei → ui", "对", "duì", "uây"]]],
  ["Vận mẫu mũi", [["an", "安", "ān", "an"], ["en", "恩", "ēn", "ân"], ["in", "音", "yīn", "in"], ["ün", "云", "yún", "uyn"], ["ian", "天", "tiān", "iên"], ["uan", "晚", "wǎn", "oan"], ["üan", "远", "yuǎn", "oen"], ["uen → un", "问", "wèn", "uân"], ["ang", "忙", "máng", "ang"], ["eng", "冷", "lěng", "âng"], ["ing", "名", "míng", "inh"], ["ong", "中", "zhōng", "ung"], ["iang", "想", "xiǎng", "iang"], ["iong", "用", "yòng", "iung"], ["uang", "王", "wáng", "oang"]]],
  ["Đặc biệt", [["er", "二", "èr", "ơ uốn lưỡi"], ["-i (z c s)", "字", "zì", "ư"], ["-i (zh ch sh r)", "是", "shì", "ư uốn lưỡi"]]]
];

// 整体认读音节: syllables read as a whole.
const PINYIN_WHOLE = [
  ["zhi", "知", "zhī"], ["chi", "吃", "chī"], ["shi", "诗", "shī"], ["ri", "日", "rì"], ["zi", "资", "zī"], ["ci", "次", "cì"], ["si", "四", "sì"],
  ["yi", "衣", "yī"], ["wu", "乌", "wū"], ["yu", "鱼", "yú"], ["ye", "也", "yě"], ["yue", "月", "yuè"], ["yuan", "远", "yuǎn"], ["yin", "音", "yīn"], ["yun", "云", "yún"], ["ying", "英", "yīng"]
];

// Minimal pairs for ear training: [[hanzi, pinyin], [hanzi, pinyin], what differs]
const PINYIN_PAIRS = [
  [["八", "bā"], ["爬", "pá"], "b – p (bật hơi)"],
  [["大", "dà"], ["他", "tā"], "d – t (bật hơi)"],
  [["哥", "gē"], ["科", "kē"], "g – k (bật hơi)"],
  [["鸡", "jī"], ["七", "qī"], "j – q (bật hơi)"],
  [["知", "zhī"], ["吃", "chī"], "zh – ch (bật hơi)"],
  [["资", "zī"], ["次", "cì"], "z – c"],
  [["四", "sì"], ["是", "shì"], "s – sh (uốn lưỡi)"],
  [["资", "zī"], ["知", "zhī"], "z – zh (uốn lưỡi)"],
  [["西", "xī"], ["诗", "shī"], "x – sh"],
  [["鸡", "jī"], ["知", "zhī"], "j – zh"],
  [["你", "nǐ"], ["里", "lǐ"], "n – l"],
  [["鱼", "yú"], ["一", "yī"], "ü – i"],
  [["路", "lù"], ["绿", "lǜ"], "u – ü"],
  [["安", "ān"], ["昂", "áng"], "an – ang"],
  [["人", "rén"], ["能", "néng"], "en – eng"],
  [["音", "yīn"], ["英", "yīng"], "in – ing"],
  [["妈", "mā"], ["马", "mǎ"], "thanh 1 – thanh 3"],
  [["麻", "má"], ["马", "mǎ"], "thanh 2 – thanh 3"],
  [["买", "mǎi"], ["卖", "mài"], "thanh 3 – thanh 4"],
  [["汤", "tāng"], ["糖", "táng"], "thanh 1 – thanh 2"]
];

// ---------- HSK Standard Course 2 (HSK标准教程 2) ----------
// Words already taught in course 1 are not repeated here.
const HSK2_LESSONS = [
  {
    id: "h2-1", no: 1, title: "九月去北京旅游最好", titleVi: "Tháng 9 đi Bắc Kinh du lịch là tốt nhất",
    grammar: ["要 + động từ: muốn / cần làm gì (我要去旅游).", "最 + tính từ / động từ: nhất (最好, 最喜欢).", "为什么 hỏi lý do: tại sao."],
    sentences: [["你觉得北京怎么样？", "Nǐ juéde Běijīng zěnmeyàng?", "Bạn thấy Bắc Kinh thế nào?"], ["九月去北京旅游最好。", "Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.", "Tháng 9 đi Bắc Kinh du lịch là tốt nhất."], ["你为什么不喜欢运动？", "Nǐ wèishénme bù xǐhuan yùndòng?", "Tại sao bạn không thích thể thao?"]],
    words: [
      ["旅游", "lǚ yóu", "du lịch", "lữ du"],
      ["觉得", "jué de", "cảm thấy", "giác đắc"],
      ["最", "zuì", "nhất", "tối"],
      ["为什么", "wèi shén me", "tại sao", "vị thập ma"],
      ["运动", "yùn dòng", "vận động, thể thao", "vận động"],
      ["踢足球", "tī zú qiú", "đá bóng", "thích túc cầu"],
      ["打篮球", "dǎ lán qiú", "chơi bóng rổ", "đả lam cầu"],
      ["游泳", "yóu yǒng", "bơi", "du vịnh"],
      ["要", "yào", "muốn, cần; sắp", "yếu"],
      ["新", "xīn", "mới", "tân"],
      ["它", "tā", "nó (đồ vật, con vật)", "tha"],
      ["眼睛", "yǎn jing", "mắt", "nhãn tình"]
    ]
  },
  {
    id: "h2-2", no: 2, title: "我每天六点起床", titleVi: "Mỗi ngày tôi dậy lúc 6 giờ",
    grammar: ["每 + lượng từ / danh từ: mỗi (每天, 每个人).", "多 + tính từ để hỏi mức độ: 多高? 多长时间?", "Thời lượng đứng sau động từ: 跑步一个小时."],
    sentences: [["我每天六点起床。", "Wǒ měi tiān liù diǎn qǐchuáng.", "Mỗi ngày tôi dậy lúc 6 giờ."], ["你生病了吗？吃药了吗？", "Nǐ shēngbìng le ma? Chī yào le ma?", "Bạn ốm à? Uống thuốc chưa?"], ["我早上跑步一个小时。", "Wǒ zǎoshang pǎobù yí ge xiǎoshí.", "Buổi sáng tôi chạy bộ một tiếng."]],
    words: [
      ["生病", "shēng bìng", "bị ốm", "sinh bệnh"],
      ["每", "měi", "mỗi", "mỗi"],
      ["早上", "zǎo shang", "buổi sáng", "tảo thượng"],
      ["跑步", "pǎo bù", "chạy bộ", "bào bộ"],
      ["起床", "qǐ chuáng", "thức dậy", "khởi sàng"],
      ["药", "yào", "thuốc", "dược"],
      ["出", "chū", "ra", "xuất"],
      ["高", "gāo", "cao", "cao"],
      ["知道", "zhī dào", "biết", "tri đạo", ["zhī dao"]],
      ["休息", "xiū xi", "nghỉ ngơi", "hưu tức"],
      ["时间", "shí jiān", "thời gian", "thời gian"],
      ["小时", "xiǎo shí", "tiếng (giờ đồng hồ)", "tiểu thời"],
      ["忙", "máng", "bận", "mang"]
    ]
  },
  {
    id: "h2-3", no: 3, title: "左边那个红色的是我的", titleVi: "Cái màu đỏ bên trái là của tôi",
    grammar: ["Cụm 的 thay cho danh từ: 红色的 = cái màu đỏ, 我的 = của tôi.", "真 + tính từ: thật là (真漂亮).", "Từ chỉ phương vị: 左边, 右边, 旁边."],
    sentences: [["左边那个红色的是我的。", "Zuǒbian nà ge hóngsè de shì wǒ de.", "Cái màu đỏ bên trái là của tôi."], ["这块手表是我丈夫送我的。", "Zhè kuài shǒubiǎo shì wǒ zhàngfu sòng wǒ de.", "Chiếc đồng hồ này là chồng tôi tặng."], ["你的房间真漂亮！", "Nǐ de fángjiān zhēn piàoliang!", "Phòng của bạn thật đẹp!"]],
    words: [
      ["左边", "zuǒ bian", "bên trái", "tả biên", ["zuǒ biān"]],
      ["右边", "yòu bian", "bên phải", "hữu biên", ["yòu biān"]],
      ["旁边", "páng biān", "bên cạnh", "bàng biên", ["páng bian"]],
      ["红", "hóng", "đỏ", "hồng"],
      ["颜色", "yán sè", "màu sắc", "nhan sắc"],
      ["白", "bái", "trắng", "bạch"],
      ["黑", "hēi", "đen", "hắc"],
      ["手表", "shǒu biǎo", "đồng hồ đeo tay", "thủ biểu"],
      ["千", "qiān", "nghìn", "thiên"],
      ["报纸", "bào zhǐ", "báo (tờ báo)", "báo chỉ"],
      ["送", "sòng", "tặng; tiễn", "tống"],
      ["牛奶", "niú nǎi", "sữa bò", "ngưu nãi"],
      ["房间", "fáng jiān", "phòng", "phòng gian"],
      ["丈夫", "zhàng fu", "chồng", "trượng phu"],
      ["真", "zhēn", "thật", "chân"]
    ]
  },
  {
    id: "h2-4", no: 4, title: "这个工作是他帮我介绍的", titleVi: "Công việc này là anh ấy giới thiệu giúp tôi",
    grammar: ["已经…了: đã… rồi (我已经工作两年了).", "两 + lượng từ (两个人); đếm số thì dùng 二.", "是…的 nhấn mạnh người / cách thức của việc đã xảy ra."],
    sentences: [["这个工作是他帮我介绍的。", "Zhè ge gōngzuò shì tā bāng wǒ jièshào de.", "Công việc này là anh ấy giới thiệu giúp tôi."], ["生日快乐！", "Shēngrì kuàilè!", "Chúc mừng sinh nhật!"], ["我已经工作两年了。", "Wǒ yǐjīng gōngzuò liǎng nián le.", "Tôi đã làm việc được hai năm rồi."]],
    words: [
      ["帮助", "bāng zhù", "giúp đỡ", "bang trợ"],
      ["介绍", "jiè shào", "giới thiệu", "giới thiệu"],
      ["生日", "shēng rì", "sinh nhật", "sinh nhật"],
      ["快乐", "kuài lè", "vui vẻ", "khoái lạc"],
      ["晚上", "wǎn shang", "buổi tối", "vãn thượng"],
      ["问题", "wèn tí", "câu hỏi, vấn đề", "vấn đề"],
      ["非常", "fēi cháng", "vô cùng, rất", "phi thường"],
      ["开始", "kāi shǐ", "bắt đầu", "khai thủy"],
      ["已经", "yǐ jīng", "đã", "dĩ kinh"],
      ["两", "liǎng", "hai (trước lượng từ)", "lưỡng"],
      ["长", "cháng", "dài", "trường"],
      ["姓", "xìng", "họ; mang họ", "tính"]
    ]
  },
  {
    id: "h2-5", no: 5, title: "就买这件吧", titleVi: "Mua chiếc này đi",
    grammar: ["就 nhấn mạnh: chính, ngay (就买这件).", "吧 cuối câu: đề nghị, rủ rê.", "Hỏi giá: 怎么卖? / 多少钱?"],
    sentences: [["这件衣服怎么卖？", "Zhè jiàn yīfu zěnme mài?", "Chiếc áo này bán thế nào?"], ["太贵了，便宜一点儿吧。", "Tài guì le, piányi yìdiǎnr ba.", "Đắt quá, rẻ một chút đi."], ["就买这件吧。", "Jiù mǎi zhè jiàn ba.", "Mua chiếc này đi."]],
    words: [
      ["件", "jiàn", "chiếc (áo); việc (lượng từ)", "kiện"],
      ["还", "hái", "còn, vẫn", "hoàn"],
      ["可以", "kě yǐ", "có thể, được", "khả dĩ"],
      ["不错", "bú cuò", "khá tốt", "bất thác", ["bù cuò"]],
      ["咖啡", "kā fēi", "cà phê", "già phê"],
      ["便宜", "pián yi", "rẻ", "tiện nghi"],
      ["贵", "guì", "đắt", "quý"],
      ["卖", "mài", "bán", "mại"],
      ["百", "bǎi", "trăm", "bách"],
      ["元", "yuán", "đồng (nhân dân tệ)", "nguyên"],
      ["就", "jiù", "thì, liền; chính là", "tựu"],
      ["对", "duì", "đúng; đối với", "đối"]
    ]
  },
  {
    id: "h2-6", no: 6, title: "你怎么不吃了", titleVi: "Sao bạn không ăn nữa?",
    grammar: ["因为…所以…: vì… nên….", "怎么 hỏi lý do với sắc thái ngạc nhiên: sao lại…?", "不…了: không… nữa (thay đổi)."],
    sentences: [["你怎么不吃了？", "Nǐ zěnme bù chī le?", "Sao bạn không ăn nữa?"], ["因为我不喜欢吃鱼，所以没吃。", "Yīnwèi wǒ bù xǐhuan chī yú, suǒyǐ méi chī.", "Vì tôi không thích ăn cá nên không ăn."], ["外面很冷，我有点儿累。", "Wàimiàn hěn lěng, wǒ yǒudiǎnr lèi.", "Bên ngoài lạnh, tôi hơi mệt."]],
    words: [
      ["鱼", "yú", "cá", "ngư"],
      ["羊肉", "yáng ròu", "thịt cừu", "dương nhục"],
      ["鸡蛋", "jī dàn", "trứng gà", "kê đản"],
      ["西瓜", "xī guā", "dưa hấu", "tây qua"],
      ["因为", "yīn wèi", "bởi vì", "nhân vị", ["yīn wei"]],
      ["所以", "suǒ yǐ", "cho nên", "sở dĩ"],
      ["外", "wài", "ngoài", "ngoại"],
      ["累", "lèi", "mệt", "lụy"]
    ]
  },
  {
    id: "h2-7", no: 7, title: "你家离公司远吗", titleVi: "Nhà bạn cách công ty có xa không?",
    grammar: ["A 离 B + 远 / 近: A cách B xa / gần.", "从 A 到 B: từ A đến B.", "坐 / 骑 / 走 + phương tiện: cách đi lại."],
    sentences: [["你家离公司远吗？", "Nǐ jiā lí gōngsī yuǎn ma?", "Nhà bạn cách công ty có xa không?"], ["不远，坐公共汽车十分钟就到了。", "Bù yuǎn, zuò gōnggòng qìchē shí fēnzhōng jiù dào le.", "Không xa, đi xe buýt 10 phút là tới."], ["从这儿到机场怎么走？", "Cóng zhèr dào jīchǎng zěnme zǒu?", "Từ đây đến sân bay đi thế nào?"]],
    words: [
      ["离", "lí", "cách (khoảng cách)", "li"],
      ["远", "yuǎn", "xa", "viễn"],
      ["近", "jìn", "gần", "cận"],
      ["公司", "gōng sī", "công ty", "công ti"],
      ["公共汽车", "gōng gòng qì chē", "xe buýt", "công cộng khí xa"],
      ["机场", "jī chǎng", "sân bay", "cơ trường"],
      ["路", "lù", "đường", "lộ"],
      ["走", "zǒu", "đi (bộ); rời đi", "tẩu"],
      ["慢", "màn", "chậm", "mạn"],
      ["快", "kuài", "nhanh", "khoái"],
      ["教室", "jiào shì", "phòng học", "giáo thất"],
      ["宾馆", "bīn guǎn", "khách sạn", "tân quán"],
      ["到", "dào", "đến", "đáo"],
      ["从", "cóng", "từ", "tùng"],
      ["自行车", "zì xíng chē", "xe đạp", "tự hành xa"]
    ]
  },
  {
    id: "h2-8", no: 8, title: "让我想想再告诉你", titleVi: "Để tôi nghĩ đã rồi nói cho bạn",
    grammar: ["让 + người + động từ: để / bảo ai làm gì.", "Lặp động từ (想想, 看看, 等等): làm thử, một chút.", "再: rồi mới, lại (việc chưa xảy ra)."],
    sentences: [["让我想想再告诉你。", "Ràng wǒ xiǎngxiang zài gàosu nǐ.", "Để tôi nghĩ đã rồi nói cho bạn."], ["服务员，请等一下。", "Fúwùyuán, qǐng děng yíxià.", "Phục vụ ơi, đợi một chút."], ["你找我有什么事情？", "Nǐ zhǎo wǒ yǒu shénme shìqing?", "Bạn tìm tôi có việc gì?"]],
    words: [
      ["让", "ràng", "để, bảo, khiến", "nhượng"],
      ["告诉", "gào su", "nói cho biết", "cáo tố"],
      ["再", "zài", "lại, nữa; rồi mới", "tái"],
      ["等", "děng", "đợi", "đẳng"],
      ["找", "zhǎo", "tìm", "trảo"],
      ["事情", "shì qing", "sự việc", "sự tình"],
      ["服务员", "fú wù yuán", "nhân viên phục vụ", "phục vụ viên"],
      ["可能", "kě néng", "có thể, có lẽ", "khả năng"]
    ]
  },
  {
    id: "h2-9", no: 9, title: "题太多，我没做完", titleVi: "Nhiều câu quá, tôi làm không xong",
    grammar: ["Bổ ngữ kết quả: động từ + 完 / 懂 / 错 (做完, 听懂, 写错).", "没 + động từ + bổ ngữ: chưa / không làm được.", "第 + số: thứ tự (第一)."],
    sentences: [["题太多，我没做完。", "Tí tài duō, wǒ méi zuò wán.", "Nhiều câu quá, tôi làm không xong."], ["你听懂了吗？", "Nǐ tīng dǒng le ma?", "Bạn nghe hiểu chưa?"], ["欢迎你来我家！", "Huānyíng nǐ lái wǒ jiā!", "Chào mừng bạn đến nhà tôi!"]],
    words: [
      ["题", "tí", "đề, câu hỏi (bài tập)", "đề"],
      ["完", "wán", "xong", "hoàn"],
      ["考试", "kǎo shì", "thi, kỳ thi", "khảo thí"],
      ["错", "cuò", "sai", "thác"],
      ["懂", "dǒng", "hiểu", "đổng"],
      ["回答", "huí dá", "trả lời", "hồi đáp"],
      ["课", "kè", "bài học, tiết học", "khóa"],
      ["第一", "dì yī", "thứ nhất", "đệ nhất"],
      ["上班", "shàng bān", "đi làm", "thượng ban"],
      ["欢迎", "huān yíng", "hoan nghênh, chào mừng", "hoan nghênh"],
      ["跳舞", "tiào wǔ", "nhảy múa", "khiêu vũ"]
    ]
  },
  {
    id: "h2-10", no: 10, title: "别找了，手机在桌子上呢", titleVi: "Đừng tìm nữa, điện thoại ở trên bàn kìa",
    grammar: ["别 + động từ (+ 了): đừng… (nữa).", "正在…呢: đang làm gì.", "Lượng từ 张: tờ, tấm (张票, 张桌子)."],
    sentences: [["别找了，手机在桌子上呢。", "Bié zhǎo le, shǒujī zài zhuōzi shang ne.", "Đừng tìm nữa, điện thoại ở trên bàn kìa."], ["孩子们正在唱歌呢。", "Háizimen zhèngzài chàng gē ne.", "Bọn trẻ đang hát."], ["我买了两张电影票。", "Wǒ mǎi le liǎng zhāng diànyǐng piào.", "Tôi đã mua hai vé xem phim."]],
    words: [
      ["别", "bié", "đừng; khác", "biệt"],
      ["手机", "shǒu jī", "điện thoại di động", "thủ cơ"],
      ["洗", "xǐ", "rửa, giặt", "tẩy"],
      ["玩", "wán", "chơi", "ngoạn"],
      ["正在", "zhèng zài", "đang", "chính tại"],
      ["唱歌", "chàng gē", "hát", "xướng ca"],
      ["大家", "dà jiā", "mọi người", "đại gia"],
      ["孩子", "hái zi", "đứa trẻ, con", "hài tử"],
      ["票", "piào", "vé", "phiếu"],
      ["张", "zhāng", "tờ, tấm (lượng từ); họ Trương", "trương"]
    ]
  },
  {
    id: "h2-11", no: 11, title: "他比我大三岁", titleVi: "Anh ấy hơn tôi ba tuổi",
    grammar: ["A 比 B + tính từ: A … hơn B (我比他高).", "A 比 B + tính từ + số lượng: 他比我大三岁.", "Phủ định: A 没有 B + tính từ."],
    sentences: [["他比我大三岁。", "Tā bǐ wǒ dà sān suì.", "Anh ấy hơn tôi ba tuổi."], ["我哥哥比我高。", "Wǒ gēge bǐ wǒ gāo.", "Anh trai tôi cao hơn tôi."], ["我妹妹去年结婚了。", "Wǒ mèimei qùnián jiéhūn le.", "Em gái tôi lấy chồng năm ngoái."]],
    words: [
      ["比", "bǐ", "so với, hơn", "tỉ"],
      ["哥哥", "gē ge", "anh trai", "ca ca"],
      ["姐姐", "jiě jie", "chị gái", "tỉ tỉ"],
      ["弟弟", "dì di", "em trai", "đệ đệ"],
      ["妹妹", "mèi mei", "em gái", "muội muội"],
      ["男人", "nán rén", "đàn ông", "nam nhân"],
      ["女人", "nǚ rén", "phụ nữ", "nữ nhân"],
      ["妻子", "qī zi", "vợ", "thê tử"],
      ["去年", "qù nián", "năm ngoái", "khứ niên"]
    ]
  },
  {
    id: "h2-12", no: 12, title: "你穿得太少了", titleVi: "Bạn mặc ít quá",
    grammar: ["Bổ ngữ trình độ: động từ + 得 + tính từ (穿得太少, 说得很好).", "Có tân ngữ thì lặp động từ: 说汉语说得很好.", "Thời tiết: 晴天, 阴天, 下雪."],
    sentences: [["你穿得太少了。", "Nǐ chuān de tài shǎo le.", "Bạn mặc ít quá."], ["今天阴天，明天是晴天。", "Jīntiān yīntiān, míngtiān shì qíngtiān.", "Hôm nay trời âm u, mai trời nắng."], ["他汉语说得很好。", "Tā Hànyǔ shuō de hěn hǎo.", "Anh ấy nói tiếng Hán rất giỏi."]],
    words: [
      ["穿", "chuān", "mặc, đi (giày)", "xuyên"],
      ["得", "de", "(trợ từ bổ ngữ trình độ)", "đắc"],
      ["晴", "qíng", "nắng, trời quang", "tình"],
      ["阴", "yīn", "âm u", "âm"],
      ["进", "jìn", "vào", "tiến"]
    ]
  },
  {
    id: "h2-13", no: 13, title: "门开着呢", titleVi: "Cửa đang mở đấy",
    grammar: ["Động từ + 着: trạng thái kéo dài (门开着, 桌子上放着书).", "向 + phương hướng / người: về phía.", "Phủ định: 没 + động từ + 着."],
    sentences: [["门开着呢。", "Mén kāi zhe ne.", "Cửa đang mở đấy."], ["他笑着说：「欢迎！」", "Tā xiào zhe shuō: “Huānyíng!”", "Anh ấy cười nói: \"Chào mừng!\""], ["我们坐船去吧。", "Wǒmen zuò chuán qù ba.", "Chúng ta đi thuyền nhé."]],
    words: [
      ["门", "mén", "cửa", "môn"],
      ["着", "zhe", "(trợ từ chỉ trạng thái đang kéo dài)", "trước"],
      ["船", "chuán", "thuyền", "thuyền"],
      ["向", "xiàng", "hướng về", "hướng"],
      ["笑", "xiào", "cười", "tiếu"]
    ]
  },
  {
    id: "h2-14", no: 14, title: "你看过那个电影吗", titleVi: "Bạn đã xem bộ phim đó chưa?",
    grammar: ["Động từ + 过: đã từng (kinh nghiệm). Phủ định: 没 + động từ + 过.", "Số + 次: bao nhiêu lần (去过两次).", "虽然…但是…: tuy… nhưng…."],
    sentences: [["你看过那个电影吗？", "Nǐ kàn guo nà ge diànyǐng ma?", "Bạn đã xem bộ phim đó chưa?"], ["我去过北京两次。", "Wǒ qù guo Běijīng liǎng cì.", "Tôi đã đến Bắc Kinh hai lần."], ["虽然很累，但是很快乐。", "Suīrán hěn lèi, dànshì hěn kuàilè.", "Tuy mệt nhưng rất vui."]],
    words: [
      ["过", "guo", "đã từng (trợ từ kinh nghiệm)", "quá", ["guò"]],
      ["次", "cì", "lần", "thứ"],
      ["意思", "yì si", "ý nghĩa; thú vị (有意思)", "ý tứ"],
      ["虽然", "suī rán", "tuy, mặc dù", "tuy nhiên"],
      ["但是", "dàn shì", "nhưng", "đãn thị"]
    ]
  },
  {
    id: "h2-15", no: 15, title: "新年就要到了", titleVi: "Năm mới sắp đến rồi",
    grammar: ["就要…了 / 快要…了: sắp… rồi.", "希望 + mệnh đề: hy vọng.", "准备 + động từ: chuẩn bị làm gì."],
    sentences: [["新年就要到了。", "Xīnnián jiù yào dào le.", "Năm mới sắp đến rồi."], ["你准备去哪儿旅游？", "Nǐ zhǔnbèi qù nǎr lǚyóu?", "Bạn định đi du lịch ở đâu?"], ["希望明天下雪。", "Xīwàng míngtiān xià xuě.", "Hy vọng ngày mai có tuyết."]],
    words: [
      ["就要", "jiù yào", "sắp (…了)", "tựu yếu"],
      ["准备", "zhǔn bèi", "chuẩn bị; dự định", "chuẩn bị"],
      ["希望", "xī wàng", "hy vọng", "hi vọng"],
      ["雪", "xuě", "tuyết", "tuyết"]
    ]
  }
];

// Grammar notes and model sentences for course 1, by lesson id.
const HSK1_NOTES = {
  l1: { grammar: ["Chào hỏi: 你好; với người lớn tuổi / cấp trên dùng 您好.", "Xin lỗi – trả lời: 对不起 – 没关系."], sentences: [["你好！", "Nǐ hǎo!", "Xin chào!"], ["您好！", "Nín hǎo!", "Chào ông / bà!"], ["对不起！— 没关系！", "Duìbuqǐ! — Méi guānxi!", "Xin lỗi! — Không sao!"]] },
  l2: { grammar: ["不 đặt trước động từ / tính từ để phủ định.", "不 + thanh 4 đọc thành bú: 不客气 bú kèqi."], sentences: [["谢谢你！— 不客气！", "Xièxie nǐ! — Bú kèqi!", "Cảm ơn bạn! — Không có gì!"], ["再见！", "Zàijiàn!", "Tạm biệt!"]] },
  l3: { grammar: ["Câu chữ 是: A 是 B (A là B). Phủ định: A 不是 B.", "Câu hỏi có 吗: thêm 吗 vào cuối câu trần thuật.", "什么 hỏi cái gì: 你叫什么名字?"], sentences: [["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"], ["我叫李月。", "Wǒ jiào Lǐ Yuè.", "Tôi tên là Lý Nguyệt."], ["你是老师吗？— 我不是老师，我是学生。", "Nǐ shì lǎoshī ma? — Wǒ bú shì lǎoshī, wǒ shì xuésheng.", "Bạn là giáo viên à? — Tôi không phải giáo viên, tôi là học sinh."]] },
  l4: { grammar: ["的 chỉ sở hữu: 我的老师 (giáo viên của tôi).", "哪 + 国: nước nào. 谁: ai.", "呢 hỏi lại: …thì sao? (我是中国人，你呢?)"], sentences: [["她是谁？", "Tā shì shéi?", "Cô ấy là ai?"], ["她是我的汉语老师。", "Tā shì wǒ de Hànyǔ lǎoshī.", "Cô ấy là cô giáo tiếng Hán của tôi."], ["你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"]] },
  l5: { grammar: ["几 hỏi số lượng nhỏ (dưới 10): 几口人?", "多大 hỏi tuổi; với trẻ nhỏ hỏi 几岁.", "了 cuối câu: báo sự thay đổi."], sentences: [["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"], ["我家有三口人。", "Wǒ jiā yǒu sān kǒu rén.", "Nhà tôi có ba người."], ["她女儿今年二十岁了。", "Tā nǚ'ér jīnnián èrshí suì le.", "Con gái cô ấy năm nay hai mươi tuổi rồi."]] },
  l6: { grammar: ["会 + động từ: biết làm gì (nhờ học mà biết).", "怎么 + động từ: hỏi cách làm (怎么写?).", "很 + tính từ làm vị ngữ: 中国菜很好吃."], sentences: [["你会说汉语吗？", "Nǐ huì shuō Hànyǔ ma?", "Bạn biết nói tiếng Hán không?"], ["中国菜很好吃。", "Zhōngguó cài hěn hǎochī.", "Món Trung Quốc rất ngon."], ["这个字怎么写？", "Zhè ge zì zěnme xiě?", "Chữ này viết thế nào?"]] },
  l7: { grammar: ["Thứ tự ngày tháng: 年 → 月 → 号 → 星期.", "Câu liên động: 去 + nơi chốn + làm gì (去学校看书).", "请问: xin hỏi (mở đầu câu hỏi lịch sự)."], sentences: [["今天几号？", "Jīntiān jǐ hào?", "Hôm nay ngày mấy?"], ["今天九月一号，星期三。", "Jīntiān jiǔ yuè yī hào, xīngqīsān.", "Hôm nay mùng 1 tháng 9, thứ tư."], ["我去学校看书。", "Wǒ qù xuéxiào kàn shū.", "Tôi đến trường đọc sách."]] },
  l8: { grammar: ["想 + động từ: muốn làm gì.", "Hỏi giá: 多少钱? Trả lời: số + 块.", "这 / 那 + lượng từ + danh từ: 这个杯子."], sentences: [["你想喝什么？— 我想喝茶。", "Nǐ xiǎng hē shénme? — Wǒ xiǎng hē chá.", "Bạn muốn uống gì? — Tôi muốn uống trà."], ["这个杯子多少钱？", "Zhè ge bēizi duōshao qián?", "Cái cốc này bao nhiêu tiền?"], ["二十八块。", "Èrshíbā kuài.", "28 đồng."]] },
  l9: { grammar: ["在 + nơi chốn: ở đâu (小猫在椅子下面).", "在 + nơi chốn + động từ: làm gì ở đâu (在医院工作).", "哪儿 hỏi nơi chốn."], sentences: [["你儿子在哪儿工作？", "Nǐ érzi zài nǎr gōngzuò?", "Con trai bạn làm việc ở đâu?"], ["他在医院工作，他是医生。", "Tā zài yīyuàn gōngzuò, tā shì yīshēng.", "Anh ấy làm ở bệnh viện, anh ấy là bác sĩ."], ["小猫在椅子下面。", "Xiǎo māo zài yǐzi xiàmiàn.", "Con mèo ở dưới ghế."]] },
  l10: { grammar: ["Câu tồn tại: nơi chốn + 有 + vật (桌子上有一本书).", "能 + động từ: có thể (được phép / có khả năng).", "和 nối hai danh từ: và."], sentences: [["桌子上有什么？", "Zhuōzi shang yǒu shénme?", "Trên bàn có gì?"], ["桌子上有一个电脑和一本书。", "Zhuōzi shang yǒu yí ge diànnǎo hé yì běn shū.", "Trên bàn có một máy tính và một quyển sách."], ["我能坐这儿吗？— 请坐！", "Wǒ néng zuò zhèr ma? — Qǐng zuò!", "Tôi ngồi đây được không? — Mời ngồi!"]] },
  l11: { grammar: ["Nói giờ: số + 点 + số + 分 (十点十分).", "Trạng ngữ thời gian đứng trước động từ: 我下午三点回家.", "什么时候: khi nào."], sentences: [["现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ là mấy giờ?"], ["现在十点十分。", "Xiànzài shí diǎn shí fēn.", "Bây giờ là 10 giờ 10 phút."], ["你什么时候回家？", "Nǐ shénme shíhou huí jiā?", "Khi nào bạn về nhà?"]] },
  l12: { grammar: ["怎么样 hỏi tình hình: 天气怎么样?", "太 + tính từ + 了: quá… (太热了).", "Phủ định tính từ: 不 + tính từ (不冷)."], sentences: [["明天天气怎么样？", "Míngtiān tiānqì zěnmeyàng?", "Thời tiết ngày mai thế nào?"], ["明天下雨，太冷了！", "Míngtiān xià yǔ, tài lěng le!", "Mai mưa, lạnh quá!"], ["你身体怎么样？", "Nǐ shēntǐ zěnmeyàng?", "Sức khỏe bạn thế nào?"]] },
  l13: { grammar: ["在 + động từ (+ 呢): đang làm gì.", "吧 cuối câu: đề nghị hoặc phỏng đoán.", "给 + người + động từ: làm gì cho ai (给你打电话)."], sentences: [["喂，你在做什么呢？", "Wèi, nǐ zài zuò shénme ne?", "A lô, bạn đang làm gì thế?"], ["我在学做中国菜呢。", "Wǒ zài xué zuò Zhōngguó cài ne.", "Tôi đang học nấu món Trung Quốc."], ["明天给我打电话吧。", "Míngtiān gěi wǒ dǎ diànhuà ba.", "Mai gọi điện cho tôi nhé."]] },
  l14: { grammar: ["Động từ + 了: hành động đã hoàn thành (买了).", "都 đứng trước động từ: đều.", "一点儿 sau động từ: một chút (买了一点儿苹果)."], sentences: [["你买了什么？", "Nǐ mǎi le shénme?", "Bạn đã mua gì?"], ["我买了一点儿苹果。", "Wǒ mǎi le yìdiǎnr píngguǒ.", "Tôi đã mua một ít táo."], ["这些衣服都很漂亮。", "Zhèxiē yīfu dōu hěn piàoliang.", "Những bộ quần áo này đều rất đẹp."]] },
  l15: { grammar: ["是…的 nhấn mạnh thời gian / nơi chốn / cách thức của việc đã xảy ra.", "一起 + động từ: cùng nhau làm gì."], sentences: [["你是什么时候来北京的？", "Nǐ shì shénme shíhou lái Běijīng de?", "Bạn đến Bắc Kinh lúc nào?"], ["我是坐飞机来的。", "Wǒ shì zuò fēijī lái de.", "Tôi đến bằng máy bay."], ["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được quen bạn."]] },
  num: { grammar: ["Số 11–99 ghép như tiếng Việt: 十一 (11), 二十 (20), 九十九 (99).", "Nói tuổi / số lượng: 二十岁, 三口人."], sentences: [["我今年二十岁。", "Wǒ jīnnián èrshí suì.", "Năm nay tôi 20 tuổi."], ["一、二、三、四、五。", "Yī, èr, sān, sì, wǔ.", "Một, hai, ba, bốn, năm."]] }
};

const COURSES = [
  { id: "hsk1", short: "HSK 1", name: "HSK Standard Course 1", zh: "HSK标准教程 1", lessons: HSK_LESSONS.map((l) => ({ ...l, ...(HSK1_NOTES[l.id] || {}) })) },
  { id: "hsk2", short: "HSK 2", name: "HSK Standard Course 2", zh: "HSK标准教程 2", lessons: HSK2_LESSONS }
];
