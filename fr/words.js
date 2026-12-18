"use strict";

// Từ và câu cho phần Luyện đọc. Từ: [từ, IPA, nghĩa]. Câu: [câu, IPA, nghĩa].
// Trong câu, "‿" đánh dấu chỗ nối âm (liaison); khi đọc và khi chấm sẽ coi như dấu cách.
// IPA viết un/um là /ɛ̃/ theo cách đọc phổ biến hiện nay (xem bảng âm).

const FR_WORD_GROUPS = [
  ["Chào hỏi", [
    ["bonjour", "bɔ̃ʒuʁ", "xin chào"], ["bonsoir", "bɔ̃swaʁ", "chào buổi tối"], ["salut", "saly", "chào (thân mật)"],
    ["au revoir", "o ʁəvwaʁ", "tạm biệt"], ["merci", "mɛʁsi", "cảm ơn"], ["s'il vous plaît", "sil vu plɛ", "làm ơn"],
    ["pardon", "paʁdɔ̃", "xin lỗi"], ["oui", "wi", "vâng, có"], ["non", "nɔ̃", "không"],
    ["bienvenue", "bjɛ̃vəny", "chào mừng"], ["à bientôt", "a bjɛ̃to", "hẹn sớm gặp lại"], ["madame", "madam", "bà, cô"],
    ["monsieur", "məsjø", "ông, ngài"], ["d'accord", "dakɔʁ", "đồng ý"], ["de rien", "də ʁjɛ̃", "không có gì"],
    ["enchanté", "ɑ̃ʃɑ̃te", "rất vui được gặp"]
  ]],
  ["Số đếm", [
    ["zéro", "zeʁo", "số 0"], ["un", "ɛ̃", "một"], ["deux", "dø", "hai"], ["trois", "tʁwa", "ba"],
    ["quatre", "katʁ", "bốn"], ["cinq", "sɛ̃k", "năm"], ["six", "sis", "sáu"], ["sept", "sɛt", "bảy"],
    ["huit", "ɥit", "tám"], ["neuf", "nœf", "chín"], ["dix", "dis", "mười"], ["onze", "ɔ̃z", "mười một"],
    ["douze", "duz", "mười hai"], ["treize", "tʁɛz", "mười ba"], ["quatorze", "katɔʁz", "mười bốn"], ["quinze", "kɛ̃z", "mười lăm"],
    ["seize", "sɛz", "mười sáu"], ["vingt", "vɛ̃", "hai mươi"], ["cent", "sɑ̃", "một trăm"], ["mille", "mil", "một nghìn"]
  ]],
  ["Gia đình & con người", [
    ["père", "pɛʁ", "bố"], ["mère", "mɛʁ", "mẹ"], ["frère", "fʁɛʁ", "anh/em trai"], ["sœur", "sœʁ", "chị/em gái"],
    ["fils", "fis", "con trai"], ["fille", "fij", "con gái, cô gái"], ["enfant", "ɑ̃fɑ̃", "đứa trẻ"], ["famille", "famij", "gia đình"],
    ["ami", "ami", "bạn"], ["homme", "ɔm", "đàn ông"], ["femme", "fam", "phụ nữ, vợ"], ["garçon", "ɡaʁsɔ̃", "cậu bé"],
    ["bébé", "bebe", "em bé"], ["grand-mère", "ɡʁɑ̃mɛʁ", "bà"], ["grand-père", "ɡʁɑ̃pɛʁ", "ông"], ["professeur", "pʁɔfɛsœʁ", "giáo viên"]
  ]],
  ["Ăn uống", [
    ["pain", "pɛ̃", "bánh mì"], ["eau", "o", "nước"], ["lait", "lɛ", "sữa"], ["café", "kafe", "cà phê"],
    ["thé", "te", "trà"], ["vin", "vɛ̃", "rượu vang"], ["fromage", "fʁɔmaʒ", "pho mát"], ["pomme", "pɔm", "quả táo"],
    ["œuf", "œf", "quả trứng"], ["poisson", "pwasɔ̃", "con cá"], ["viande", "vjɑ̃d", "thịt"], ["poulet", "pulɛ", "thịt gà"],
    ["riz", "ʁi", "gạo, cơm"], ["sucre", "sykʁ", "đường"], ["sel", "sɛl", "muối"], ["gâteau", "ɡato", "bánh ngọt"],
    ["chocolat", "ʃɔkɔla", "sô-cô-la"], ["légume", "leɡym", "rau"], ["fruit", "fʁɥi", "trái cây"], ["croissant", "kʁwasɑ̃", "bánh sừng bò"],
    ["bière", "bjɛʁ", "bia"], ["soupe", "sup", "súp"], ["beurre", "bœʁ", "bơ"]
  ]],
  ["Thời gian", [
    ["jour", "ʒuʁ", "ngày"], ["nuit", "nɥi", "đêm"], ["matin", "matɛ̃", "buổi sáng"], ["soir", "swaʁ", "buổi tối"],
    ["aujourd'hui", "oʒuʁdɥi", "hôm nay"], ["demain", "dəmɛ̃", "ngày mai"], ["hier", "jɛʁ", "hôm qua"], ["semaine", "səmɛn", "tuần"],
    ["mois", "mwa", "tháng"], ["année", "ane", "năm"], ["heure", "œʁ", "giờ"], ["lundi", "lɛ̃di", "thứ Hai"],
    ["mardi", "maʁdi", "thứ Ba"], ["mercredi", "mɛʁkʁədi", "thứ Tư"], ["jeudi", "ʒødi", "thứ Năm"], ["vendredi", "vɑ̃dʁədi", "thứ Sáu"],
    ["samedi", "samdi", "thứ Bảy"], ["dimanche", "dimɑ̃ʃ", "Chủ nhật"], ["maintenant", "mɛ̃tnɑ̃", "bây giờ"], ["toujours", "tuʒuʁ", "luôn luôn"]
  ]],
  ["Nơi chốn & đồ vật", [
    ["maison", "mɛzɔ̃", "ngôi nhà"], ["école", "ekɔl", "trường học"], ["ville", "vil", "thành phố"], ["rue", "ʁy", "con phố"],
    ["gare", "ɡaʁ", "nhà ga"], ["hôpital", "ɔpital", "bệnh viện"], ["magasin", "maɡazɛ̃", "cửa hàng"], ["restaurant", "ʁɛstɔʁɑ̃", "nhà hàng"],
    ["église", "eɡliz", "nhà thờ"], ["pays", "pei", "đất nước"], ["France", "fʁɑ̃s", "nước Pháp"], ["livre", "livʁ", "quyển sách"],
    ["table", "tabl", "cái bàn"], ["chaise", "ʃɛz", "cái ghế"], ["porte", "pɔʁt", "cửa ra vào"], ["fenêtre", "fənɛtʁ", "cửa sổ"],
    ["voiture", "vwatyʁ", "ô tô"], ["vélo", "velo", "xe đạp"], ["téléphone", "telefɔn", "điện thoại"], ["argent", "aʁʒɑ̃", "tiền"],
    ["clé", "kle", "chìa khoá"], ["lit", "li", "cái giường"], ["chambre", "ʃɑ̃bʁ", "phòng ngủ"]
  ]],
  ["Tính từ & màu sắc", [
    ["grand", "ɡʁɑ̃", "to, cao"], ["petit", "pəti", "nhỏ"], ["bon", "bɔ̃", "tốt, ngon"], ["beau", "bo", "đẹp"],
    ["belle", "bɛl", "đẹp (giống cái)"], ["nouveau", "nuvo", "mới"], ["vieux", "vjø", "già, cũ"], ["jeune", "ʒœn", "trẻ"],
    ["chaud", "ʃo", "nóng"], ["froid", "fʁwa", "lạnh"], ["content", "kɔ̃tɑ̃", "vui"], ["facile", "fasil", "dễ"],
    ["difficile", "difisil", "khó"], ["blanc", "blɑ̃", "trắng"], ["noir", "nwaʁ", "đen"], ["rouge", "ʁuʒ", "đỏ"],
    ["bleu", "blø", "xanh dương"], ["vert", "vɛʁ", "xanh lá"], ["jaune", "ʒon", "vàng"], ["gris", "ɡʁi", "xám"]
  ]],
  ["Động từ", [
    ["être", "ɛtʁ", "là, thì, ở"], ["avoir", "avwaʁ", "có"], ["aller", "ale", "đi"], ["faire", "fɛʁ", "làm"],
    ["venir", "vəniʁ", "đến"], ["manger", "mɑ̃ʒe", "ăn"], ["boire", "bwaʁ", "uống"], ["parler", "paʁle", "nói"],
    ["aimer", "eme", "yêu, thích"], ["voir", "vwaʁ", "nhìn thấy"], ["lire", "liʁ", "đọc"], ["écrire", "ekʁiʁ", "viết"],
    ["dormir", "dɔʁmiʁ", "ngủ"], ["travailler", "tʁavaje", "làm việc"], ["habiter", "abite", "sống, cư trú"], ["comprendre", "kɔ̃pʁɑ̃dʁ", "hiểu"],
    ["apprendre", "apʁɑ̃dʁ", "học"], ["savoir", "savwaʁ", "biết"], ["vouloir", "vulwaʁ", "muốn"], ["pouvoir", "puvwaʁ", "có thể"]
  ]],
  ["Từ nhỏ hay gặp", [
    ["je", "ʒə", "tôi"], ["tu", "ty", "bạn (thân)"], ["il", "il", "anh ấy, nó"], ["elle", "ɛl", "cô ấy"],
    ["nous", "nu", "chúng tôi"], ["vous", "vu", "các bạn, ngài"], ["et", "e", "và"], ["avec", "avɛk", "cùng với"],
    ["dans", "dɑ̃", "trong"], ["sur", "syʁ", "trên"], ["sous", "su", "dưới"], ["très", "tʁɛ", "rất"],
    ["beaucoup", "boku", "nhiều"], ["aussi", "osi", "cũng"], ["mais", "mɛ", "nhưng"], ["pourquoi", "puʁkwa", "tại sao"],
    ["comment", "kɔmɑ̃", "thế nào"], ["où", "u", "ở đâu"], ["quand", "kɑ̃", "khi nào"], ["qui", "ki", "ai"], ["quoi", "kwa", "cái gì"]
  ]]
];

const FR_SENTENCE_GROUPS = [
  ["Chào hỏi", [
    ["Bonjour, madame !", "bɔ̃ʒuʁ madam", "Chào bà!"],
    ["Comment‿allez-vous ?", "kɔmɑ̃t‿ale vu", "Ông/bà có khoẻ không?"],
    ["Je vais bien, merci.", "ʒə vɛ bjɛ̃ mɛʁsi", "Tôi khoẻ, cảm ơn."],
    ["Bonne nuit.", "bɔn nɥi", "Chúc ngủ ngon."],
    ["À demain !", "a dəmɛ̃", "Hẹn mai gặp!"],
    ["Merci beaucoup !", "mɛʁsi boku", "Cảm ơn nhiều!"],
    ["De rien.", "də ʁjɛ̃", "Không có gì."]
  ]],
  ["Giới thiệu bản thân", [
    ["Comment tu t'appelles ?", "kɔmɑ̃ ty tapɛl", "Bạn tên là gì?"],
    ["Je m'appelle Lan.", "ʒə mapɛl lan", "Tôi tên là Lan."],
    ["Je suis vietnamienne.", "ʒə sɥi vjɛtnamjɛn", "Tôi là người Việt (nữ)."],
    ["J'habite à Hanoï.", "ʒabit a anɔi", "Tôi sống ở Hà Nội."],
    ["J'ai deux‿enfants.", "ʒe døz‿ɑ̃fɑ̃", "Tôi có hai đứa con."],
    ["Elle‿a vingt‿ans.", "ɛl‿a vɛ̃t‿ɑ̃", "Cô ấy hai mươi tuổi."],
    ["Mon‿ami habite en France.", "mɔ̃n‿ami abit ɑ̃ fʁɑ̃s", "Bạn tôi sống ở Pháp."]
  ]],
  ["Khi chưa hiểu", [
    ["Tu parles français ?", "ty paʁl fʁɑ̃sɛ", "Bạn nói tiếng Pháp không?"],
    ["Je parle un peu français.", "ʒə paʁl ɛ̃ pø fʁɑ̃sɛ", "Tôi nói được một chút tiếng Pháp."],
    ["Je ne comprends pas.", "ʒə nə kɔ̃pʁɑ̃ pa", "Tôi không hiểu."],
    ["Pouvez-vous répéter, s'il vous plaît ?", "puve vu ʁepete sil vu plɛ", "Ông/bà nhắc lại được không ạ?"],
    ["Parlez plus lentement, s'il vous plaît.", "paʁle ply lɑ̃tmɑ̃ sil vu plɛ", "Làm ơn nói chậm hơn."],
    ["Qu'est-ce que c'est ?", "kɛs kə sɛ", "Cái gì đây?"]
  ]],
  ["Ở quán cà phê, ngoài phố", [
    ["Un café, s'il vous plaît.", "ɛ̃ kafe sil vu plɛ", "Cho một cà phê ạ."],
    ["Je voudrais un verre d'eau.", "ʒə vudʁɛ ɛ̃ vɛʁ do", "Tôi muốn một cốc nước."],
    ["C'est combien ?", "sɛ kɔ̃bjɛ̃", "Bao nhiêu tiền?"],
    ["L'addition, s'il vous plaît.", "ladisjɔ̃ sil vu plɛ", "Cho xin hoá đơn."],
    ["Bon‿appétit !", "bɔn‿apeti", "Chúc ngon miệng!"],
    ["Où est la gare ?", "u ɛ la ɡaʁ", "Nhà ga ở đâu?"],
    ["Excusez-moi, où sont les toilettes ?", "ɛkskyze mwa u sɔ̃ le twalɛt", "Xin lỗi, nhà vệ sinh ở đâu?"]
  ]],
  ["Câu hằng ngày", [
    ["Il fait chaud aujourd'hui.", "il fɛ ʃo oʒuʁdɥi", "Hôm nay trời nóng."],
    ["Il fait froid en‿hiver.", "il fɛ fʁwa ɑ̃n‿ivɛʁ", "Mùa đông trời lạnh."],
    ["J'aime le chocolat.", "ʒɛm lə ʃɔkɔla", "Tôi thích sô-cô-la."],
    ["Le pain est très bon.", "lə pɛ̃ ɛ tʁɛ bɔ̃", "Bánh mì rất ngon."],
    ["Ma sœur aime les fleurs.", "ma sœʁ ɛm le flœʁ", "Chị tôi thích hoa."],
    ["Le garçon mange une pomme.", "lə ɡaʁsɔ̃ mɑ̃ʒ yn pɔm", "Cậu bé ăn một quả táo."],
    ["Nous‿avons un chat noir.", "nuz‿avɔ̃ ɛ̃ ʃa nwaʁ", "Chúng tôi có một con mèo đen."],
    ["Les‿enfants sont‿à l'école.", "lez‿ɑ̃fɑ̃ sɔ̃t‿a lekɔl", "Bọn trẻ đang ở trường."],
    ["Ils‿ont une grande maison.", "ilz‿ɔ̃ yn ɡʁɑ̃d mɛzɔ̃", "Họ có một ngôi nhà lớn."],
    ["Il y a un livre sur la table.", "il i a ɛ̃ livʁ syʁ la tabl", "Có một quyển sách trên bàn."],
    ["C'est‿un bon‿ami.", "sɛt‿ɛ̃ bɔn‿ami", "Đó là một người bạn tốt."],
    ["Vous‿êtes très gentil.", "vuz‿ɛt tʁɛ ʒɑ̃ti", "Ông/bà thật tốt bụng."],
    ["Nous‿allons au cinéma ce soir.", "nuz‿alɔ̃ o sinema sə swaʁ", "Tối nay chúng tôi đi xem phim."],
    ["Le ciel est bleu.", "lə sjɛl ɛ blø", "Bầu trời xanh."]
  ]]
];
