// Lesson texts (bài khoá): short dialogues written for this app around each lesson's
// topic, grammar and vocabulary (not copied from the textbook).
// lesson id → [[title, [[speaker, hanzi, pinyin, Vietnamese], …]], …]
const LESSON_TEXTS = {
  l1: [
    ["Gặp bạn", [["A", "你好！", "Nǐ hǎo!", "Chào bạn!"], ["B", "你好！", "Nǐ hǎo!", "Chào bạn!"]]],
    ["Chào thầy giáo", [["A", "您好！", "Nín hǎo!", "Em chào thầy ạ!"], ["B", "你们好！", "Nǐmen hǎo!", "Chào các em!"]]],
    ["Xin lỗi", [["A", "对不起！", "Duìbuqǐ!", "Xin lỗi!"], ["B", "没关系。", "Méi guānxi.", "Không sao."]]]
  ],
  l2: [
    ["Cảm ơn", [["A", "谢谢你！", "Xièxie nǐ!", "Cảm ơn bạn!"], ["B", "不客气！", "Bú kèqi!", "Không có gì!"]]],
    ["Tạm biệt", [["A", "再见！", "Zàijiàn!", "Tạm biệt!"], ["B", "再见！", "Zàijiàn!", "Tạm biệt!"]]],
    ["Không cần cảm ơn", [["A", "谢谢！", "Xièxie!", "Cảm ơn!"], ["B", "不谢。", "Bú xiè.", "Không cần cảm ơn đâu."]]]
  ],
  l3: [
    ["Làm quen", [
      ["A", "你好！我叫安娜。你叫什么名字？", "Nǐ hǎo! Wǒ jiào Ānnà. Nǐ jiào shénme míngzi?", "Chào bạn! Mình tên là Anna. Bạn tên gì?"],
      ["B", "我叫小明。", "Wǒ jiào Xiǎo Míng.", "Mình tên là Tiểu Minh."]
    ]],
    ["Bạn là ai?", [
      ["A", "你是老师吗？", "Nǐ shì lǎoshī ma?", "Bạn là giáo viên à?"],
      ["B", "我不是老师，我是学生。", "Wǒ bú shì lǎoshī, wǒ shì xuésheng.", "Tôi không phải giáo viên, tôi là học sinh."],
      ["A", "你是中国人吗？", "Nǐ shì Zhōngguó rén ma?", "Bạn là người Trung Quốc à?"],
      ["B", "我不是中国人，我是美国人。", "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.", "Tôi không phải người Trung Quốc, tôi là người Mỹ."]
    ]]
  ],
  l4: [
    ["Đây là ai?", [
      ["A", "她是谁？", "Tā shì shéi?", "Cô ấy là ai?"],
      ["B", "她是我的汉语老师。", "Tā shì wǒ de Hànyǔ lǎoshī.", "Cô ấy là cô giáo tiếng Hán của tôi."],
      ["A", "他呢？", "Tā ne?", "Còn anh ấy?"],
      ["B", "他是我的同学。", "Tā shì wǒ de tóngxué.", "Anh ấy là bạn học của tôi."]
    ]],
    ["Người nước nào?", [
      ["A", "你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"],
      ["B", "我是美国人。你呢？", "Wǒ shì Měiguó rén. Nǐ ne?", "Tôi là người Mỹ. Còn bạn?"],
      ["A", "我是中国人。他是我朋友。", "Wǒ shì Zhōngguó rén. Tā shì wǒ péngyou.", "Tôi là người Trung Quốc. Anh ấy là bạn tôi."]
    ]]
  ],
  l5: [
    ["Gia đình", [
      ["A", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"],
      ["B", "我家有三口人。", "Wǒ jiā yǒu sān kǒu rén.", "Nhà tôi có ba người."]
    ]],
    ["Hỏi tuổi", [
      ["A", "你女儿今年几岁了？", "Nǐ nǚ'ér jīnnián jǐ suì le?", "Con gái anh năm nay mấy tuổi rồi?"],
      ["B", "她今年四岁了。", "Tā jīnnián sì suì le.", "Năm nay cháu bốn tuổi rồi."],
      ["A", "李老师多大了？", "Lǐ lǎoshī duō dà le?", "Thầy Lý bao nhiêu tuổi rồi?"],
      ["B", "他今年五十岁了。", "Tā jīnnián wǔshí suì le.", "Năm nay thầy năm mươi tuổi rồi."]
    ]]
  ],
  l6: [
    ["Biết nói tiếng Hán không?", [
      ["A", "你会说汉语吗？", "Nǐ huì shuō Hànyǔ ma?", "Bạn biết nói tiếng Hán không?"],
      ["B", "我会说汉语。", "Wǒ huì shuō Hànyǔ.", "Tôi biết nói tiếng Hán."],
      ["A", "你妈妈会说汉语吗？", "Nǐ māma huì shuō Hànyǔ ma?", "Mẹ bạn biết nói tiếng Hán không?"],
      ["B", "她不会说。", "Tā bú huì shuō.", "Mẹ tôi không biết nói."]
    ]],
    ["Món Trung Quốc", [
      ["A", "中国菜好吃吗？", "Zhōngguó cài hǎochī ma?", "Món Trung Quốc có ngon không?"],
      ["B", "中国菜很好吃。", "Zhōngguó cài hěn hǎochī.", "Món Trung Quốc rất ngon."],
      ["A", "你会做中国菜吗？", "Nǐ huì zuò Zhōngguó cài ma?", "Bạn biết nấu món Trung Quốc không?"],
      ["B", "我不会做。", "Wǒ bú huì zuò.", "Tôi không biết nấu."]
    ]],
    ["Chữ này viết thế nào?", [
      ["A", "这个字怎么写？", "Zhè ge zì zěnme xiě?", "Chữ này viết thế nào?"],
      ["B", "对不起，我不会写。", "Duìbuqǐ, wǒ bú huì xiě.", "Xin lỗi, tôi không biết viết."],
      ["A", "这个字怎么读？", "Zhè ge zì zěnme dú?", "Chữ này đọc thế nào?"],
      ["B", "我也不会读。", "Wǒ yě bú huì dú.", "Tôi cũng không biết đọc."]
    ]]
  ],
  l7: [
    ["Hôm nay ngày mấy?", [
      ["A", "请问，今天几号？", "Qǐngwèn, jīntiān jǐ hào?", "Xin hỏi, hôm nay ngày mấy?"],
      ["B", "今天九月一号。", "Jīntiān jiǔ yuè yī hào.", "Hôm nay mùng 1 tháng 9."],
      ["A", "今天星期几？", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy?"],
      ["B", "星期三。", "Xīngqīsān.", "Thứ tư."]
    ]],
    ["Đến trường", [
      ["A", "明天你去学校吗？", "Míngtiān nǐ qù xuéxiào ma?", "Ngày mai bạn có đến trường không?"],
      ["B", "我去学校看书。", "Wǒ qù xuéxiào kàn shū.", "Tôi đến trường đọc sách."],
      ["A", "昨天呢？", "Zuótiān ne?", "Còn hôm qua?"],
      ["B", "昨天我去学校看书了。", "Zuótiān wǒ qù xuéxiào kàn shū le.", "Hôm qua tôi đã đến trường đọc sách."]
    ]]
  ],
  l8: [
    ["Muốn ăn uống gì?", [
      ["A", "你想喝什么？", "Nǐ xiǎng hē shénme?", "Bạn muốn uống gì?"],
      ["B", "我想喝茶。", "Wǒ xiǎng hē chá.", "Tôi muốn uống trà."],
      ["A", "你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"],
      ["B", "我想吃米饭。", "Wǒ xiǎng chī mǐfàn.", "Tôi muốn ăn cơm."]
    ]],
    ["Đi mua đồ", [
      ["A", "下午你想做什么？", "Xiàwǔ nǐ xiǎng zuò shénme?", "Chiều nay bạn muốn làm gì?"],
      ["B", "我想去商店买杯子。", "Wǒ xiǎng qù shāngdiàn mǎi bēizi.", "Tôi muốn đến cửa hàng mua cốc."]
    ]],
    ["Hỏi giá", [
      ["A", "这个杯子多少钱？", "Zhè ge bēizi duōshao qián?", "Cái cốc này bao nhiêu tiền?"],
      ["B", "二十八块。", "Èrshíbā kuài.", "28 đồng."],
      ["A", "那个呢？", "Nà ge ne?", "Còn cái kia?"],
      ["B", "那个十块。", "Nà ge shí kuài.", "Cái kia 10 đồng."]
    ]]
  ],
  l9: [
    ["Con mèo đâu rồi?", [
      ["A", "小猫在哪儿？", "Xiǎo māo zài nǎr?", "Con mèo đâu rồi?"],
      ["B", "小猫在那儿。", "Xiǎo māo zài nàr.", "Con mèo ở đằng kia."],
      ["A", "小狗在哪儿？", "Xiǎo gǒu zài nǎr?", "Con chó đâu?"],
      ["B", "小狗在椅子下面。", "Xiǎo gǒu zài yǐzi xiàmiàn.", "Con chó ở dưới ghế."]
    ]],
    ["Làm việc ở đâu?", [
      ["A", "你爸爸在哪儿工作？", "Nǐ bàba zài nǎr gōngzuò?", "Bố bạn làm việc ở đâu?"],
      ["B", "他在医院工作，他是医生。", "Tā zài yīyuàn gōngzuò, tā shì yīshēng.", "Bố tôi làm ở bệnh viện, ông là bác sĩ."],
      ["A", "你儿子呢？", "Nǐ érzi ne?", "Còn con trai anh?"],
      ["B", "我儿子在学校工作。", "Wǒ érzi zài xuéxiào gōngzuò.", "Con trai tôi làm việc ở trường học."]
    ]]
  ],
  l10: [
    ["Trên bàn có gì?", [
      ["A", "桌子上有什么？", "Zhuōzi shang yǒu shénme?", "Trên bàn có gì?"],
      ["B", "桌子上有一个电脑和一本书。", "Zhuōzi shang yǒu yí ge diànnǎo hé yì běn shū.", "Trên bàn có một cái máy tính và một quyển sách."],
      ["A", "杯子在哪儿？", "Bēizi zài nǎr?", "Cái cốc ở đâu?"],
      ["B", "杯子在电脑后面。", "Bēizi zài diànnǎo hòumiàn.", "Cái cốc ở phía sau máy tính."]
    ]],
    ["Ngồi đây được không?", [
      ["A", "这儿有人吗？", "Zhèr yǒu rén ma?", "Chỗ này có ai ngồi không?"],
      ["B", "没有。", "Méiyǒu.", "Không có."],
      ["A", "我能坐这儿吗？", "Wǒ néng zuò zhèr ma?", "Tôi ngồi đây được không?"],
      ["B", "请坐！", "Qǐng zuò!", "Mời ngồi!"]
    ]]
  ],
  l11: [
    ["Mấy giờ rồi?", [
      ["A", "现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ?"],
      ["B", "现在十点十分。", "Xiànzài shí diǎn shí fēn.", "Bây giờ là 10 giờ 10 phút."],
      ["A", "中午几点吃饭？", "Zhōngwǔ jǐ diǎn chī fàn?", "Buổi trưa mấy giờ ăn cơm?"],
      ["B", "十二点吃饭。", "Shí'èr diǎn chī fàn.", "12 giờ ăn cơm."]
    ]],
    ["Khi nào?", [
      ["A", "你什么时候回家？", "Nǐ shénme shíhou huí jiā?", "Khi nào bạn về nhà?"],
      ["B", "我下午五点回家。", "Wǒ xiàwǔ wǔ diǎn huí jiā.", "5 giờ chiều tôi về nhà."],
      ["A", "我们什么时候去看电影？", "Wǒmen shénme shíhou qù kàn diànyǐng?", "Khi nào chúng ta đi xem phim?"],
      ["B", "星期六。", "Xīngqīliù.", "Thứ bảy."]
    ]],
    ["Sống ở đâu?", [
      ["A", "你住在哪儿？", "Nǐ zhù zài nǎr?", "Bạn sống ở đâu?"],
      ["B", "我住在北京。", "Wǒ zhù zài Běijīng.", "Tôi sống ở Bắc Kinh."]
    ]]
  ],
  l12: [
    ["Thời tiết", [
      ["A", "昨天北京的天气怎么样？", "Zuótiān Běijīng de tiānqì zěnmeyàng?", "Hôm qua thời tiết Bắc Kinh thế nào?"],
      ["B", "太热了。", "Tài rè le.", "Nóng quá."],
      ["A", "明天呢？", "Míngtiān ne?", "Còn ngày mai?"],
      ["B", "明天天气很好，不太冷。", "Míngtiān tiānqì hěn hǎo, bú tài lěng.", "Mai trời đẹp, không lạnh lắm."]
    ]],
    ["Sức khỏe", [
      ["A", "你身体怎么样？", "Nǐ shēntǐ zěnmeyàng?", "Sức khỏe bạn thế nào?"],
      ["B", "我身体不太好。天气太冷了。", "Wǒ shēntǐ bú tài hǎo. Tiānqì tài lěng le.", "Tôi không khỏe lắm. Trời lạnh quá."],
      ["A", "你多喝水，多吃水果。", "Nǐ duō hē shuǐ, duō chī shuǐguǒ.", "Bạn uống nhiều nước, ăn nhiều hoa quả nhé."]
    ]],
    ["Trời mưa", [
      ["A", "王小姐，你什么时候来北京？", "Wáng xiǎojiě, nǐ shénme shíhou lái Běijīng?", "Cô Vương, khi nào cô đến Bắc Kinh?"],
      ["B", "明天下雨，我不来了。", "Míngtiān xià yǔ, wǒ bù lái le.", "Mai trời mưa, tôi không đến nữa."]
    ]]
  ],
  l13: [
    ["Gọi điện thoại", [
      ["A", "喂，你在做什么呢？", "Wéi, nǐ zài zuò shénme ne?", "A lô, bạn đang làm gì thế?"],
      ["B", "我在看电视呢。", "Wǒ zài kàn diànshì ne.", "Tôi đang xem tivi."],
      ["A", "你妈妈也在看电视吗？", "Nǐ māma yě zài kàn diànshì ma?", "Mẹ bạn cũng đang xem tivi à?"],
      ["B", "没有，她在学做中国菜呢。", "Méiyǒu, tā zài xué zuò Zhōngguó cài ne.", "Không, mẹ đang học nấu món Trung Quốc."]
    ]],
    ["Hôm qua làm gì?", [
      ["A", "昨天上午你在做什么？", "Zuótiān shàngwǔ nǐ zài zuò shénme?", "Sáng hôm qua bạn đang làm gì?"],
      ["B", "我在睡觉呢。你呢？", "Wǒ zài shuìjiào ne. Nǐ ne?", "Tôi đang ngủ. Còn bạn?"],
      ["A", "我在学习汉语。我很喜欢学汉语。", "Wǒ zài xuéxí Hànyǔ. Wǒ hěn xǐhuan xué Hànyǔ.", "Tôi đang học tiếng Hán. Tôi rất thích học tiếng Hán."],
      ["B", "明天给我打电话吧。", "Míngtiān gěi wǒ dǎ diànhuà ba.", "Mai gọi điện cho tôi nhé."]
    ]]
  ],
  l14: [
    ["Đi mua đồ", [
      ["A", "昨天上午你去哪儿了？", "Zuótiān shàngwǔ nǐ qù nǎr le?", "Sáng hôm qua bạn đi đâu?"],
      ["B", "我去商店买东西了。", "Wǒ qù shāngdiàn mǎi dōngxi le.", "Tôi đi cửa hàng mua đồ."],
      ["A", "你买了什么？", "Nǐ mǎi le shénme?", "Bạn đã mua gì?"],
      ["B", "我买了一点儿苹果。", "Wǒ mǎi le yìdiǎnr píngguǒ.", "Tôi mua một ít táo."]
    ]],
    ["Ông Vương đâu?", [
      ["A", "你看见王先生了吗？", "Nǐ kànjiàn Wáng xiānsheng le ma?", "Bạn có thấy ông Vương không?"],
      ["B", "看见了，他开车去商店了。", "Kànjiàn le, tā kāi chē qù shāngdiàn le.", "Thấy rồi, ông ấy lái xe đi cửa hàng rồi."],
      ["A", "他什么时候回来？", "Tā shénme shíhou huílai?", "Khi nào ông ấy về?"],
      ["B", "他二十分钟后回来。", "Tā èrshí fēnzhōng hòu huílai.", "20 phút nữa ông ấy về."]
    ]],
    ["Nhiều quần áo", [
      ["A", "她买了不少衣服啊！", "Tā mǎi le bù shǎo yīfu a!", "Cô ấy mua không ít quần áo nhỉ!"],
      ["B", "这些衣服都很漂亮。", "Zhèxiē yīfu dōu hěn piàoliang.", "Những bộ quần áo này đều rất đẹp."]
    ]]
  ],
  l15: [
    ["Rất vui được quen bạn", [
      ["A", "认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được quen bạn."],
      ["B", "认识你我也很高兴。", "Rènshi nǐ wǒ yě hěn gāoxìng.", "Tôi cũng rất vui được quen bạn."],
      ["A", "你是什么时候来北京的？", "Nǐ shì shénme shíhou lái Běijīng de?", "Bạn đến Bắc Kinh lúc nào?"],
      ["B", "我是今年三月来的。", "Wǒ shì jīnnián sān yuè lái de.", "Tôi đến vào tháng 3 năm nay."]
    ]],
    ["Đến bằng gì?", [
      ["A", "你是怎么来的？", "Nǐ shì zěnme lái de?", "Bạn đến bằng gì?"],
      ["B", "我是坐飞机来的。", "Wǒ shì zuò fēijī lái de.", "Tôi đến bằng máy bay."],
      ["A", "你们是在哪儿认识的？", "Nǐmen shì zài nǎr rènshi de?", "Các bạn quen nhau ở đâu?"],
      ["B", "我们是在大学认识的。", "Wǒmen shì zài dàxué rènshi de.", "Chúng tôi quen nhau ở trường đại học."]
    ]],
    ["Đi ăn cơm", [
      ["A", "我们一起去饭店吃饭吧。", "Wǒmen yìqǐ qù fàndiàn chī fàn ba.", "Chúng ta cùng đi nhà hàng ăn cơm nhé."],
      ["B", "好，我们坐出租车去吧。", "Hǎo, wǒmen zuò chūzūchē qù ba.", "Được, chúng ta đi taxi nhé."]
    ]]
  ],
  num: [
    ["Số tuổi, số điện thoại", [
      ["A", "你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"],
      ["B", "我今年二十岁。", "Wǒ jīnnián èrshí suì.", "Năm nay tôi 20 tuổi."],
      ["A", "你的电话是多少？", "Nǐ de diànhuà shì duōshao?", "Số điện thoại của bạn là bao nhiêu?"],
      ["B", "一三九，八七六五，四三二一。", "Yāo sān jiǔ, bā qī liù wǔ, sì sān èr yāo.", "139 8765 4321 (khi đọc số điện thoại, 一 đọc là yāo)."]
    ]]
  ],

  "h2-1": [
    ["Du lịch Bắc Kinh", [
      ["A", "你觉得北京怎么样？", "Nǐ juéde Běijīng zěnmeyàng?", "Bạn thấy Bắc Kinh thế nào?"],
      ["B", "我觉得北京很漂亮。", "Wǒ juéde Běijīng hěn piàoliang.", "Tôi thấy Bắc Kinh rất đẹp."],
      ["A", "什么时候去北京旅游最好？", "Shénme shíhou qù Běijīng lǚyóu zuì hǎo?", "Đi Bắc Kinh du lịch lúc nào là tốt nhất?"],
      ["B", "九月去北京旅游最好，天气不冷也不热。", "Jiǔ yuè qù Běijīng lǚyóu zuì hǎo, tiānqì bù lěng yě bú rè.", "Tháng 9 đi là tốt nhất, trời không lạnh cũng không nóng."]
    ]],
    ["Thể thao", [
      ["A", "你喜欢什么运动？", "Nǐ xǐhuan shénme yùndòng?", "Bạn thích môn thể thao nào?"],
      ["B", "我最喜欢踢足球。你呢？", "Wǒ zuì xǐhuan tī zúqiú. Nǐ ne?", "Tôi thích nhất là đá bóng. Còn bạn?"],
      ["A", "我喜欢游泳。", "Wǒ xǐhuan yóuyǒng.", "Tôi thích bơi."],
      ["B", "为什么？", "Wèishénme?", "Tại sao?"],
      ["A", "因为游泳对身体很好。", "Yīnwèi yóuyǒng duì shēntǐ hěn hǎo.", "Vì bơi tốt cho sức khỏe."]
    ]],
    ["Chú chó mới", [
      ["A", "这是我的新小狗。", "Zhè shì wǒ de xīn xiǎo gǒu.", "Đây là chú chó con mới của tôi."],
      ["B", "它的眼睛真漂亮！", "Tā de yǎnjing zhēn piàoliang!", "Mắt nó đẹp thật!"],
      ["A", "我要和它一起去旅游。", "Wǒ yào hé tā yìqǐ qù lǚyóu.", "Tôi muốn cùng nó đi du lịch."]
    ]]
  ],
  "h2-2": [
    ["Một ngày của tôi", [
      ["A", "你每天几点起床？", "Nǐ měi tiān jǐ diǎn qǐchuáng?", "Mỗi ngày bạn mấy giờ dậy?"],
      ["B", "我每天六点起床，早上去跑步。", "Wǒ měi tiān liù diǎn qǐchuáng, zǎoshang qù pǎobù.", "Mỗi ngày tôi dậy lúc 6 giờ, buổi sáng đi chạy bộ."],
      ["A", "你跑多长时间？", "Nǐ pǎo duō cháng shíjiān?", "Bạn chạy bao lâu?"],
      ["B", "一个小时。", "Yí ge xiǎoshí.", "Một tiếng."]
    ]],
    ["Bị ốm", [
      ["A", "你怎么了？生病了吗？", "Nǐ zěnme le? Shēngbìng le ma?", "Bạn sao thế? Bị ốm à?"],
      ["B", "我身体不太好，吃药了。", "Wǒ shēntǐ bú tài hǎo, chī yào le.", "Tôi không khỏe lắm, uống thuốc rồi."],
      ["A", "你要多休息。", "Nǐ yào duō xiūxi.", "Bạn cần nghỉ ngơi nhiều."],
      ["B", "知道了，谢谢你。", "Zhīdao le, xièxie nǐ.", "Biết rồi, cảm ơn bạn."]
    ]]
  ],
  "h2-3": [
    ["Cái nào là của bạn?", [
      ["A", "左边那个红色的是你的吗？", "Zuǒbian nà ge hóngsè de shì nǐ de ma?", "Cái màu đỏ bên trái là của bạn à?"],
      ["B", "不是，我的是右边那个白色的。", "Bú shì, wǒ de shì yòubian nà ge báisè de.", "Không, của tôi là cái màu trắng bên phải."],
      ["A", "你喜欢什么颜色？", "Nǐ xǐhuan shénme yánsè?", "Bạn thích màu gì?"],
      ["B", "我喜欢黑色。", "Wǒ xǐhuan hēisè.", "Tôi thích màu đen."]
    ]],
    ["Món quà", [
      ["A", "这块手表真漂亮！", "Zhè kuài shǒubiǎo zhēn piàoliang!", "Chiếc đồng hồ này đẹp thật!"],
      ["B", "是我丈夫送我的。", "Shì wǒ zhàngfu sòng wǒ de.", "Là chồng tôi tặng tôi."],
      ["A", "多少钱？", "Duōshao qián?", "Bao nhiêu tiền?"],
      ["B", "三千多块。", "Sān qiān duō kuài.", "Hơn ba nghìn đồng."]
    ]],
    ["Trong phòng", [
      ["A", "报纸在哪儿？", "Bàozhǐ zài nǎr?", "Tờ báo ở đâu?"],
      ["B", "在房间里，电脑旁边。", "Zài fángjiān li, diànnǎo pángbiān.", "Trong phòng, bên cạnh máy tính."],
      ["A", "牛奶呢？", "Niúnǎi ne?", "Còn sữa?"],
      ["B", "在桌子上。", "Zài zhuōzi shang.", "Trên bàn."]
    ]]
  ],
  "h2-4": [
    ["Công việc mới", [
      ["A", "你的新工作怎么样？", "Nǐ de xīn gōngzuò zěnmeyàng?", "Công việc mới của bạn thế nào?"],
      ["B", "非常好。这个工作是我朋友帮我介绍的。", "Fēicháng hǎo. Zhè ge gōngzuò shì wǒ péngyou bāng wǒ jièshào de.", "Rất tốt. Công việc này là bạn tôi giới thiệu giúp."],
      ["A", "你什么时候开始工作的？", "Nǐ shénme shíhou kāishǐ gōngzuò de?", "Bạn bắt đầu làm từ khi nào?"],
      ["B", "我已经工作两个月了。", "Wǒ yǐjīng gōngzuò liǎng ge yuè le.", "Tôi đã làm được hai tháng rồi."]
    ]],
    ["Sinh nhật", [
      ["A", "今天是我的生日。", "Jīntiān shì wǒ de shēngrì.", "Hôm nay là sinh nhật tôi."],
      ["B", "生日快乐！晚上我们一起吃饭吧。", "Shēngrì kuàilè! Wǎnshang wǒmen yìqǐ chī fàn ba.", "Chúc mừng sinh nhật! Tối nay chúng ta cùng ăn cơm nhé."]
    ]],
    ["Hỏi họ", [
      ["A", "您贵姓？", "Nín guì xìng?", "Ông họ gì ạ?"],
      ["B", "我姓张。", "Wǒ xìng Zhāng.", "Tôi họ Trương."],
      ["A", "张先生，我能问您一个问题吗？", "Zhāng xiānsheng, wǒ néng wèn nín yí ge wèntí ma?", "Ông Trương, tôi có thể hỏi ông một câu không?"]
    ]]
  ],
  "h2-5": [
    ["Mua áo", [
      ["A", "这件衣服怎么卖？", "Zhè jiàn yīfu zěnme mài?", "Chiếc áo này bán thế nào?"],
      ["B", "三百元。", "Sānbǎi yuán.", "300 tệ."],
      ["A", "太贵了，便宜一点儿吧。", "Tài guì le, piányi yìdiǎnr ba.", "Đắt quá, rẻ chút đi."],
      ["B", "两百五，可以吗？", "Liǎngbǎi wǔ, kěyǐ ma?", "250 được không?"],
      ["A", "可以，就买这件吧。", "Kěyǐ, jiù mǎi zhè jiàn ba.", "Được, mua chiếc này đi."]
    ]],
    ["Uống cà phê", [
      ["A", "你还想喝什么？", "Nǐ hái xiǎng hē shénme?", "Bạn còn muốn uống gì nữa?"],
      ["B", "来一杯咖啡吧。", "Lái yì bēi kāfēi ba.", "Cho một cốc cà phê nhé."],
      ["A", "这儿的咖啡很不错。", "Zhèr de kāfēi hěn búcuò.", "Cà phê ở đây khá ngon."],
      ["B", "对，我也觉得。", "Duì, wǒ yě juéde.", "Đúng, tôi cũng thấy vậy."]
    ]]
  ],
  "h2-6": [
    ["Bữa ăn", [
      ["A", "你怎么不吃了？", "Nǐ zěnme bù chī le?", "Sao bạn không ăn nữa?"],
      ["B", "我不喜欢吃鱼。", "Wǒ bù xǐhuan chī yú.", "Tôi không thích ăn cá."],
      ["A", "那吃点儿羊肉吧。", "Nà chī diǎnr yángròu ba.", "Vậy ăn chút thịt cừu đi."],
      ["B", "好，再来一个鸡蛋。", "Hǎo, zài lái yí ge jīdàn.", "Được, thêm một quả trứng nữa."]
    ]],
    ["Trời mưa", [
      ["A", "你今天怎么没去跑步？", "Nǐ jīntiān zěnme méi qù pǎobù?", "Hôm nay sao bạn không đi chạy bộ?"],
      ["B", "因为外面下雨，所以没去。", "Yīnwèi wàimiàn xià yǔ, suǒyǐ méi qù.", "Vì bên ngoài mưa nên tôi không đi."],
      ["A", "你累吗？吃点儿西瓜吧。", "Nǐ lèi ma? Chī diǎnr xīguā ba.", "Bạn mệt không? Ăn chút dưa hấu đi."]
    ]]
  ],
  "h2-7": [
    ["Đi làm", [
      ["A", "你家离公司远吗？", "Nǐ jiā lí gōngsī yuǎn ma?", "Nhà bạn cách công ty xa không?"],
      ["B", "不远，很近。", "Bù yuǎn, hěn jìn.", "Không xa, rất gần."],
      ["A", "你怎么去上班？", "Nǐ zěnme qù shàngbān?", "Bạn đi làm bằng gì?"],
      ["B", "我骑自行车，十分钟就到了。", "Wǒ qí zìxíngchē, shí fēnzhōng jiù dào le.", "Tôi đi xe đạp, 10 phút là đến."]
    ]],
    ["Hỏi đường", [
      ["A", "请问，从这儿到机场怎么走？", "Qǐngwèn, cóng zhèr dào jīchǎng zěnme zǒu?", "Xin hỏi, từ đây đến sân bay đi thế nào?"],
      ["B", "坐公共汽车要一个小时，太慢了。坐出租车快。", "Zuò gōnggòng qìchē yào yí ge xiǎoshí, tài màn le. Zuò chūzūchē kuài.", "Đi xe buýt mất một tiếng, chậm quá. Đi taxi nhanh hơn."],
      ["A", "宾馆离机场远吗？", "Bīnguǎn lí jīchǎng yuǎn ma?", "Khách sạn cách sân bay xa không?"],
      ["B", "不太远。", "Bú tài yuǎn.", "Không xa lắm."]
    ]]
  ],
  "h2-8": [
    ["Rủ đi xem phim", [
      ["A", "明天我们去看电影，好吗？", "Míngtiān wǒmen qù kàn diànyǐng, hǎo ma?", "Mai chúng ta đi xem phim nhé?"],
      ["B", "让我想想再告诉你。", "Ràng wǒ xiǎngxiang zài gàosu nǐ.", "Để tôi nghĩ đã rồi nói cho bạn."],
      ["A", "好，我等你。", "Hǎo, wǒ děng nǐ.", "Được, tôi đợi bạn."]
    ]],
    ["Ở khách sạn", [
      ["A", "服务员！", "Fúwùyuán!", "Phục vụ ơi!"],
      ["B", "您好，请等一下。", "Nín hǎo, qǐng děng yíxià.", "Chào ông, xin đợi một chút."],
      ["A", "我找王先生，有点儿事情。", "Wǒ zhǎo Wáng xiānsheng, yǒu diǎnr shìqing.", "Tôi tìm ông Vương, có chút việc."],
      ["B", "他可能在房间里。", "Tā kěnéng zài fángjiān li.", "Có lẽ ông ấy ở trong phòng."]
    ]]
  ],
  "h2-9": [
    ["Sau giờ thi", [
      ["A", "考试怎么样？", "Kǎoshì zěnmeyàng?", "Thi thế nào?"],
      ["B", "题太多，我没做完。", "Tí tài duō, wǒ méi zuò wán.", "Nhiều câu quá, tôi làm không xong."],
      ["A", "第一题你做对了吗？", "Dì yī tí nǐ zuò duì le ma?", "Câu thứ nhất bạn làm đúng không?"],
      ["B", "我做错了。", "Wǒ zuò cuò le.", "Tôi làm sai rồi."]
    ]],
    ["Trên lớp", [
      ["A", "老师的问题你听懂了吗？", "Lǎoshī de wèntí nǐ tīng dǒng le ma?", "Câu hỏi của thầy bạn nghe hiểu chưa?"],
      ["B", "听懂了，但是我不会回答。", "Tīng dǒng le, dànshì wǒ bú huì huídá.", "Hiểu rồi, nhưng tôi không biết trả lời."]
    ]],
    ["Buổi tối", [
      ["A", "欢迎你来我家！晚上的课你去吗？", "Huānyíng nǐ lái wǒ jiā! Wǎnshang de kè nǐ qù ma?", "Chào mừng bạn đến nhà tôi! Buổi học tối nay bạn có đi không?"],
      ["B", "不去，我要去跳舞。", "Bú qù, wǒ yào qù tiàowǔ.", "Không, tôi đi nhảy."]
    ]]
  ],
  "h2-10": [
    ["Tìm điện thoại", [
      ["A", "我的手机呢？", "Wǒ de shǒujī ne?", "Điện thoại của tôi đâu?"],
      ["B", "别找了，手机在桌子上呢。", "Bié zhǎo le, shǒujī zài zhuōzi shang ne.", "Đừng tìm nữa, điện thoại ở trên bàn kìa."]
    ]],
    ["Bọn trẻ", [
      ["A", "孩子们在做什么呢？", "Háizimen zài zuò shénme ne?", "Bọn trẻ đang làm gì thế?"],
      ["B", "他们正在唱歌呢。", "Tāmen zhèngzài chàng gē ne.", "Chúng đang hát."],
      ["A", "大家别玩了，来吃饭吧。", "Dàjiā bié wán le, lái chī fàn ba.", "Mọi người đừng chơi nữa, đến ăn cơm đi."],
      ["B", "先洗手吧！", "Xiān xǐ shǒu ba!", "Rửa tay trước đã!"]
    ]],
    ["Vé xem phim", [
      ["A", "我买了两张电影票。", "Wǒ mǎi le liǎng zhāng diànyǐng piào.", "Tôi mua hai vé xem phim."],
      ["B", "太好了！", "Tài hǎo le!", "Tuyệt quá!"]
    ]]
  ],
  "h2-11": [
    ["Anh trai", [
      ["A", "他是你哥哥吗？", "Tā shì nǐ gēge ma?", "Anh ấy là anh trai bạn à?"],
      ["B", "是，他比我大三岁。", "Shì, tā bǐ wǒ dà sān suì.", "Đúng, anh ấy hơn tôi ba tuổi."],
      ["A", "他比你高。", "Tā bǐ nǐ gāo.", "Anh ấy cao hơn bạn."],
      ["B", "对，他也比我忙。", "Duì, tā yě bǐ wǒ máng.", "Đúng, anh ấy cũng bận hơn tôi."]
    ]],
    ["Gia đình", [
      ["A", "你有姐姐吗？", "Nǐ yǒu jiějie ma?", "Bạn có chị gái không?"],
      ["B", "没有，我有一个弟弟和一个妹妹。", "Méiyǒu, wǒ yǒu yí ge dìdi hé yí ge mèimei.", "Không, tôi có một em trai và một em gái."],
      ["A", "那个女人是谁？", "Nà ge nǚrén shì shéi?", "Người phụ nữ kia là ai?"],
      ["B", "是王先生的妻子。她是去年来北京的。", "Shì Wáng xiānsheng de qīzi. Tā shì qùnián lái Běijīng de.", "Là vợ ông Vương. Bà ấy đến Bắc Kinh năm ngoái."]
    ]]
  ],
  "h2-12": [
    ["Mặc ấm vào", [
      ["A", "今天外面很冷，你穿得太少了。", "Jīntiān wàimiàn hěn lěng, nǐ chuān de tài shǎo le.", "Hôm nay ngoài trời lạnh, bạn mặc ít quá."],
      ["B", "没关系，我不冷。", "Méi guānxi, wǒ bù lěng.", "Không sao, tôi không lạnh."],
      ["A", "快进来吧！", "Kuài jìnlai ba!", "Mau vào trong đi!"]
    ]],
    ["Thời tiết", [
      ["A", "明天天气怎么样？", "Míngtiān tiānqì zěnmeyàng?", "Mai thời tiết thế nào?"],
      ["B", "今天阴天，明天是晴天。", "Jīntiān yīntiān, míngtiān shì qíngtiān.", "Hôm nay trời âm u, mai trời nắng."]
    ]],
    ["Nói giỏi", [
      ["A", "他汉语说得怎么样？", "Tā Hànyǔ shuō de zěnmeyàng?", "Anh ấy nói tiếng Hán thế nào?"],
      ["B", "他汉语说得很好，字也写得很漂亮。", "Tā Hànyǔ shuō de hěn hǎo, zì yě xiě de hěn piàoliang.", "Anh ấy nói tiếng Hán rất giỏi, chữ cũng viết rất đẹp."]
    ]]
  ],
  "h2-13": [
    ["Cửa đang mở", [
      ["A", "门开着呢，进来吧！", "Mén kāi zhe ne, jìnlai ba!", "Cửa mở đấy, vào đi!"],
      ["B", "谢谢。你在笑什么？", "Xièxie. Nǐ zài xiào shénme?", "Cảm ơn. Bạn đang cười gì thế?"],
      ["A", "我在看手机呢。", "Wǒ zài kàn shǒujī ne.", "Tôi đang xem điện thoại."]
    ]],
    ["Đi thuyền", [
      ["A", "你看，那个人向我们笑呢。", "Nǐ kàn, nà ge rén xiàng wǒmen xiào ne.", "Nhìn kìa, người đó đang cười với chúng ta."],
      ["B", "他是我同学。", "Tā shì wǒ tóngxué.", "Đó là bạn học của tôi."],
      ["A", "我们坐船去他家吧。", "Wǒmen zuò chuán qù tā jiā ba.", "Chúng ta đi thuyền đến nhà anh ấy nhé."]
    ]]
  ],
  "h2-14": [
    ["Bộ phim", [
      ["A", "你看过那个电影吗？", "Nǐ kàn guo nà ge diànyǐng ma?", "Bạn đã xem bộ phim đó chưa?"],
      ["B", "看过，我看过两次。", "Kàn guo, wǒ kàn guo liǎng cì.", "Xem rồi, tôi đã xem hai lần."],
      ["A", "有意思吗？", "Yǒu yìsi ma?", "Có hay không?"],
      ["B", "非常有意思。", "Fēicháng yǒu yìsi.", "Rất hay."]
    ]],
    ["Đã đến Trung Quốc chưa?", [
      ["A", "你去过中国吗？", "Nǐ qù guo Zhōngguó ma?", "Bạn đã từng đến Trung Quốc chưa?"],
      ["B", "去过一次。虽然很累，但是很快乐。", "Qù guo yí cì. Suīrán hěn lèi, dànshì hěn kuàilè.", "Đã đến một lần. Tuy mệt nhưng rất vui."]
    ]]
  ],
  "h2-15": [
    ["Năm mới", [
      ["A", "新年就要到了，你准备去哪儿？", "Xīnnián jiù yào dào le, nǐ zhǔnbèi qù nǎr?", "Năm mới sắp đến rồi, bạn định đi đâu?"],
      ["B", "我准备回家。你呢？", "Wǒ zhǔnbèi huí jiā. Nǐ ne?", "Tôi định về nhà. Còn bạn?"],
      ["A", "我要去北京旅游。", "Wǒ yào qù Běijīng lǚyóu.", "Tôi sẽ đi Bắc Kinh du lịch."]
    ]],
    ["Tuyết", [
      ["A", "北京下雪了吗？", "Běijīng xià xuě le ma?", "Bắc Kinh có tuyết chưa?"],
      ["B", "还没有。", "Hái méiyǒu.", "Vẫn chưa."],
      ["A", "希望我到的时候下雪。", "Xīwàng wǒ dào de shíhou xià xuě.", "Hy vọng lúc tôi đến trời có tuyết."]
    ]]
  ]
};
