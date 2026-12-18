// Shinkanzen Master N2 · Ngữ pháp (新完全マスター文法 N2), part 1 (文の文法1).
// Lessons and the number of forms per lesson follow the publisher's table of contents (lesson 21 is
// not listed there and was added from memory). Lessons 1–2 were checked against a study list; the
// forms of the other lessons are reconstructed from memory and may differ from the book.
// Explanations, examples and exercises are written for this app.
//
// Lesson: { id: "g1", no, part: "Ⅰ" | "Ⅱ" | "Ⅲ", title, titleVi, points }
// Point:  [pattern, Vietnamese meaning, connection (接続), note, [[example, Vietnamese], …], related?]
//   Examples use furigana markup 漢字[かんじ]; {…} marks the grammar form.
const N2G_LESSONS = [
  { id: "g1", no: 1, part: "Ⅰ", title: "～とき・～直後に", titleVi: "Khi, lúc; ngay sau khi",
    points: [
      ["～際（に）", "khi, lúc (trang trọng)", "Vる/Vた・Nの＋際（に）", "Dùng trong văn bản, thông báo; trang trọng hơn とき.", [["お降[お]りの{際[さい]は}、お忘[わす]れ物[もの]にご注意[ちゅうい]ください。", "Khi xuống xe, xin chú ý đừng để quên đồ."], ["パスポートを申請[しんせい]する{際[さい]に}、写真[しゃしん]が二枚[にまい]必要[ひつよう]です。", "Khi xin cấp hộ chiếu cần hai tấm ảnh."]], "≒ ～とき"],
      ["～に際して・～にあたって", "nhân dịp, khi bắt đầu (việc quan trọng)", "Vる・N＋に際して/にあたって", "Dùng cho sự kiện đặc biệt, quan trọng; văn trang trọng.", [["入学[にゅうがく]{に際[さい]して}、学長[がくちょう]から挨拶[あいさつ]があった。", "Nhân dịp nhập học, hiệu trưởng có lời phát biểu."], ["新[あたら]しい事業[じぎょう]を始[はじ]める{にあたって}、市場[しじょう]調査[ちょうさ]を行[おこな]った。", "Trước khi bắt đầu dự án mới, chúng tôi đã khảo sát thị trường."]], "→ ～際（に）"],
      ["～たとたん（に）", "vừa mới … thì ngay lập tức (điều bất ngờ)", "Vた＋とたん（に）", "Vế sau là việc bất ngờ, ngoài ý muốn; không dùng cho ý chí của người nói.", [["立[た]ち上[あ]がった{とたん}、めまいがした。", "Vừa đứng dậy thì tôi chóng mặt."], ["家[いえ]を出[で]た{とたんに}、雨[あめ]が降[ふ]り出[だ]した。", "Vừa ra khỏi nhà thì trời đổ mưa."]], "≒ ～か～ないかのうちに"],
      ["～（か）と思うと・～（か）と思ったら", "vừa mới … thì đã (thay đổi nhanh)", "Vた＋（か）と思うと/思ったら", "Hai việc nối tiếp rất nhanh; không dùng cho hành động của chính mình.", [["空[そら]が暗[くら]くなった{かと思[おも]うと}、激[はげ]しい雨[あめ]が降[ふ]ってきた。", "Trời vừa tối sầm lại thì mưa như trút."], ["弟[おとうと]は帰[かえ]ってきた{と思[おも]ったら}、すぐ遊[あそ]びに出[で]かけた。", "Em trai vừa về đến nhà đã lại đi chơi ngay."]]],
      ["～か～ないかのうちに", "vừa mới … (gần như cùng lúc)", "Vる/Vた＋か＋Vない＋かのうちに", "Hai việc xảy ra gần như đồng thời.", [["ベルが{鳴[な]るか鳴[な]らないかのうちに}、学生[がくせい]たちは教室[きょうしつ]を飛[と]び出[だ]した。", "Chuông vừa reo, học sinh đã lao ra khỏi lớp."], ["横[よこ]に{なるかならないかのうちに}、子[こ]どもは眠[ねむ]ってしまった。", "Vừa nằm xuống là đứa trẻ đã ngủ."]], "→ ～たとたん（に）"]
    ]
  },
  { id: "g2", no: 2, part: "Ⅰ", title: "～している（進行中）", titleVi: "Đang diễn ra, xu hướng",
    points: [
      ["～最中だ・～最中に", "đúng lúc đang …", "Vている・Nの＋最中", "Nhấn mạnh thời điểm hành động đang diễn ra; thường vế sau là việc xen ngang.", [["会議[かいぎ]の{最中[さいちゅう]に}、電話[でんわ]が鳴[な]った。", "Đúng lúc đang họp thì điện thoại reo."], ["食事[しょくじ]をしている{最中[さいちゅう]に}、地震[じしん]が起[お]きた。", "Đúng lúc đang ăn thì động đất xảy ra."]]],
      ["～うちに", "trong lúc (còn) …; trong khi … thì (bất giác)", "Vる/Vている/Vない・Aい・Aな-な・Nの＋うちに", "① Làm trước khi trạng thái thay đổi. ② Trong lúc … thì tự nhiên có thay đổi.", [["若[わか]い{うちに}、いろいろな国[くに]へ行[い]きたい。", "Tôi muốn đi nhiều nước khi còn trẻ."], ["本[ほん]を読[よ]んでいる{うちに}、眠[ねむ]ってしまった。", "Đọc sách một lúc thì tôi ngủ quên."]]],
      ["～ばかりだ・～一方だ", "ngày càng … (xu hướng một chiều)", "Vる＋ばかりだ/一方だ", "ばかりだ thường dùng cho chiều hướng xấu.", [["父[ちち]の病気[びょうき]は悪[わる]くなる{ばかりだ}。", "Bệnh của bố ngày càng nặng."], ["この町[まち]の人口[じんこう]は増[ふ]える{一方[いっぽう]だ}。", "Dân số thị trấn này cứ tăng mãi."]]],
      ["～（よ）うとしている", "sắp sửa …", "V意向形＋としている", "Diễn tả thời điểm ngay trước khi việc xảy ra.", [["日[ひ]が沈[しず]{もうとしている}。", "Mặt trời sắp lặn."], ["電車[でんしゃ]のドアが閉[し]{まろうとしている}とき、彼[かれ]が駆[か]け込[こ]んできた。", "Đúng lúc cửa tàu sắp đóng thì anh ấy lao vào."]]],
      ["～つつある", "đang dần dần …", "Vます＋つつある", "Văn viết; thay đổi đang tiếp diễn.", [["地球[ちきゅう]の気温[きおん]は上[あ]がり{つつある}。", "Nhiệt độ Trái Đất đang dần tăng lên."], ["景気[けいき]は回復[かいふく]し{つつある}。", "Kinh tế đang dần hồi phục."]]],
      ["～つつ（も）", "vừa … vừa; (つつも) tuy … nhưng", "Vます＋つつ（も）", "① Hai hành động đồng thời (văn viết). ② つつも: tuy biết … nhưng vẫn.", [["景色[けしき]を楽[たの]しみ{つつ}、山道[やまみち]を歩[ある]いた。", "Vừa ngắm cảnh vừa đi trên đường núi."], ["体[からだ]に悪[わる]いと知[し]り{つつも}、たばこをやめられない。", "Dù biết có hại cho sức khoẻ nhưng không bỏ được thuốc lá."]], "≒ ～ながら"]
    ]
  },
  { id: "g3", no: 3, part: "Ⅰ", title: "～から～まで", titleVi: "Phạm vi, giới hạn",
    points: [
      ["～から～にかけて", "từ … đến (khoảng thời gian, vùng, ranh giới không rõ)", "N＋から＋N＋にかけて", "", [["今夜[こんや]から明日[あした]の朝[あさ]{にかけて}、大雨[おおあめ]が降[ふ]るでしょう。", "Từ đêm nay đến sáng mai sẽ có mưa lớn."], ["関東[かんとう]から東北[とうほく]{にかけて}強[つよ]い地震[じしん]があった。", "Có động đất mạnh từ vùng Kanto đến Tohoku."]], "→ ～にわたって"],
      ["～にわたって", "suốt, trải dài khắp (phạm vi lớn)", "N＋にわたって/にわたる＋N", "Nhấn mạnh quy mô lớn của thời gian, không gian.", [["会議[かいぎ]は五時間[ごじかん]{にわたって}続[つづ]いた。", "Cuộc họp kéo dài suốt 5 tiếng."], ["台風[たいふう]で広[ひろ]い範囲[はんい]{にわたって}被害[ひがい]が出[で]た。", "Bão gây thiệt hại trên phạm vi rộng."]]],
      ["～を通じて・～を通して", "suốt (thời gian); thông qua (phương tiện)", "N＋を通じて/を通して", "① Suốt toàn bộ thời gian. ② Qua trung gian, phương tiện.", [["この地方[ちほう]は一年[いちねん]{を通[つう]じて}暖[あたた]かい。", "Vùng này ấm áp quanh năm."], ["友人[ゆうじん]{を通[とお]して}彼女[かのじょ]と知[し]り合[あ]った。", "Tôi quen cô ấy thông qua một người bạn."]]],
      ["～をはじめ（として）", "tiêu biểu là, trước tiên là … (và cả …)", "N＋をはじめ（として/とする）", "Nêu ví dụ tiêu biểu trong nhóm.", [["日本[にほん]には富士山[ふじさん]{をはじめ}、美[うつく]しい山[やま]がたくさんある。", "Nhật Bản có nhiều núi đẹp, tiêu biểu là núi Phú Sĩ."], ["社長[しゃちょう]{をはじめとして}、社員[しゃいん]全員[ぜんいん]が参加[さんか]した。", "Từ giám đốc trở xuống, toàn bộ nhân viên đều tham gia."]]],
      ["～限り（は）", "chừng nào còn …; trong phạm vi …", "Vる/Vている/Vない・N＋限り", "Khi điều kiện còn duy trì thì vế sau còn đúng.", [["私[わたし]が知[し]っている{限[かぎ]り}、彼[かれ]は嘘[うそ]をつく人[ひと]ではない。", "Theo như tôi biết, anh ấy không phải người nói dối."], ["体[からだ]が丈夫[じょうぶ]な{限[かぎ]り}、働[はたら]き続[つづ]けたい。", "Chừng nào còn khoẻ, tôi muốn tiếp tục làm việc."]], "→ ～ない限り"]
    ]
  },
  { id: "g4", no: 4, part: "Ⅰ", title: "～だけでない", titleVi: "Không chỉ … mà còn",
    points: [
      ["～に限らず", "không chỉ giới hạn ở …", "N＋に限らず", "", [["この店[みせ]は若者[わかもの]{に限[かぎ]らず}、お年寄[としよ]りにも人気[にんき]がある。", "Quán này không chỉ giới trẻ mà cả người già cũng thích."], ["日曜日[にちようび]{に限[かぎ]らず}、平日[へいじつ]も混[こ]んでいる。", "Không chỉ chủ nhật, ngày thường cũng đông."]]],
      ["～のみならず", "không chỉ … mà còn (văn viết)", "N・普通形＋のみならず", "Trang trọng hơn だけでなく.", [["この問題[もんだい]は日本[にほん]{のみならず}、世界[せかい]の問題[もんだい]でもある。", "Vấn đề này không chỉ của Nhật mà còn của cả thế giới."], ["彼[かれ]は勉強[べんきょう]ができる{のみならず}、スポーツも得意[とくい]だ。", "Cậu ấy không chỉ học giỏi mà còn giỏi thể thao."]]],
      ["～ばかりか", "không những … mà còn (mức độ cao hơn)", "普通形（Aな-な・N）＋ばかりか", "Vế sau thường gây bất ngờ hơn vế trước.", [["彼[かれ]は謝[あやま]らない{ばかりか}、怒[おこ]り出[だ]した。", "Anh ta không những không xin lỗi mà còn nổi giận."], ["この薬[くすり]は効[き]かない{ばかりか}、副作用[ふくさよう]もある。", "Thuốc này không những không hiệu quả mà còn có tác dụng phụ."]]],
      ["～上（に）", "hơn nữa, thêm vào đó", "普通形（Aな-な・Nの/である）＋上（に）", "Cộng thêm cùng chiều (tốt + tốt, xấu + xấu).", [["この部屋[へや]は広[ひろ]い{上[うえ]に}、駅[えき]から近[ちか]い。", "Phòng này rộng lại gần ga."], ["道[みち]に迷[まよ]った{上[うえ]に}、雨[あめ]にも降[ふ]られた。", "Đã lạc đường lại còn bị mắc mưa."]]],
      ["～はもちろん・～はもとより", "… thì đương nhiên rồi, ngay cả … cũng", "N＋はもちろん/はもとより", "はもとより trang trọng hơn.", [["この店[みせ]は味[あじ]{はもちろん}、サービスもいい。", "Quán này hương vị thì khỏi nói, phục vụ cũng tốt."], ["彼[かれ]は英語[えいご]{はもとより}、フランス語[ご]も話[はな]せる。", "Anh ấy tiếng Anh thì đương nhiên, tiếng Pháp cũng nói được."]]],
      ["～に加えて", "thêm vào …, cộng với", "N＋に加えて", "", [["強[つよ]い風[かぜ]{に加[くわ]えて}、雨[あめ]も激[はげ]しくなってきた。", "Thêm vào gió mạnh, mưa cũng trở nên dữ dội."], ["給料[きゅうりょう]{に加[くわ]えて}、ボーナスも出[で]た。", "Ngoài lương còn có cả tiền thưởng."]]]
    ]
  },
  { id: "g5", no: 5, part: "Ⅰ", title: "～につれて", titleVi: "Thay đổi đi kèm",
    points: [
      ["～につれて", "càng … thì càng (thay đổi theo)", "Vる・N＋につれて", "Hai sự thay đổi diễn ra song song.", [["時間[じかん]がたつ{につれて}、痛[いた]みが消[き]えていった。", "Thời gian trôi qua, cơn đau dần biến mất."], ["年[とし]をとる{につれて}、体力[たいりょく]が落[お]ちてくる。", "Càng có tuổi, thể lực càng giảm."]]],
      ["～にしたがって", "theo đà …, càng … càng; làm theo", "Vる・N＋にしたがって", "Ngoài nghĩa thay đổi song song còn có nghĩa \"làm theo (chỉ dẫn)\".", [["上[うえ]に行[い]く{にしたがって}、気温[きおん]が下[さ]がる。", "Càng lên cao nhiệt độ càng giảm."], ["係員[かかりいん]の指示[しじ]{にしたがって}、避難[ひなん]してください。", "Hãy sơ tán theo chỉ dẫn của nhân viên."]]],
      ["～とともに", "cùng với; đồng thời với", "Vる・N＋とともに", "① Cùng với ai. ② Cùng lúc thay đổi.", [["経済[けいざい]の発展[はってん]{とともに}、生活[せいかつ]が豊[ゆた]かになった。", "Cùng với sự phát triển kinh tế, đời sống trở nên sung túc."], ["家族[かぞく]{とともに}新年[しんねん]を祝[いわ]った。", "Tôi đón mừng năm mới cùng gia đình."]]],
      ["～に伴って", "cùng với, kéo theo", "Vる・N＋に伴って/に伴う＋N", "Văn viết; sự thay đổi này kéo theo thay đổi khác.", [["人口[じんこう]の増加[ぞうか]{に伴[ともな]って}、住宅[じゅうたく]が不足[ふそく]している。", "Cùng với sự gia tăng dân số, nhà ở trở nên thiếu thốn."], ["台風[たいふう]の接近[せっきん]{に伴[ともな]い}、風[かぜ]が強[つよ]くなってきた。", "Bão đến gần kéo theo gió mạnh lên."]]]
    ]
  },
  { id: "g6", no: 6, part: "Ⅰ", title: "～によって", titleVi: "Tuỳ theo, căn cứ vào",
    points: [
      ["～に応じて", "tương ứng với, tuỳ theo", "N＋に応じて/に応じた＋N", "", [["年齢[ねんれい]{に応[おう]じて}、料金[りょうきん]が変[か]わる。", "Giá thay đổi tuỳ theo độ tuổi."], ["お客様[きゃくさま]の希望[きぼう]{に応[おう]じた}サービスを提供[ていきょう]する。", "Cung cấp dịch vụ đáp ứng mong muốn của khách."]]],
      ["～次第で・～次第だ", "tuỳ vào … mà", "N＋次第で/次第だ", "Kết quả được quyết định bởi N.", [["結果[けっか]は努力[どりょく]{次第[しだい]だ}。", "Kết quả tuỳ vào nỗ lực."], ["天気[てんき]{次第[しだい]で}、明日[あした]の予定[よてい]を決[き]めよう。", "Tuỳ thời tiết mà quyết định lịch ngày mai."]], "→ ～次第（ngay khi）"],
      ["～によって・～による", "do, bởi; tuỳ (mà khác nhau)", "N＋によって/による＋N", "Nguyên nhân, phương tiện, chủ thể (câu bị động), sự khác biệt.", [["国[くに]{によって}習慣[しゅうかん]が違[ちが]う。", "Phong tục khác nhau tuỳ đất nước."], ["台風[たいふう]{による}被害[ひがい]が広[ひろ]がっている。", "Thiệt hại do bão đang lan rộng."]]],
      ["～によっては", "tuỳ trường hợp, có khi", "N＋によっては", "Nêu một trường hợp đặc biệt trong số nhiều trường hợp.", [["場合[ばあい]{によっては}、手術[しゅじゅつ]が必要[ひつよう]になる。", "Tuỳ trường hợp, có khi cần phẫu thuật."], ["人[ひと]{によっては}、この味[あじ]を苦手[にがて]に感[かん]じる。", "Có người không hợp với vị này."]]],
      ["～に基づいて", "dựa trên", "N＋に基づいて/に基づく＋N", "Lấy N làm căn cứ, tiêu chuẩn.", [["調査[ちょうさ]の結果[けっか]{に基[もと]づいて}、計画[けいかく]を立[た]てた。", "Lập kế hoạch dựa trên kết quả khảo sát."], ["この映画[えいが]は事実[じじつ]{に基[もと]づいた}話[はなし]だ。", "Bộ phim này dựa trên câu chuyện có thật."]], "→ ～をもとに"]
    ]
  },
  { id: "g7", no: 7, part: "Ⅰ", title: "～を中心に", titleVi: "Lấy … làm trung tâm, cơ sở",
    points: [
      ["～を中心に", "lấy … làm trung tâm", "N＋を中心に（して）/を中心とする", "", [["駅[えき]{を中心[ちゅうしん]に}、町[まち]が広[ひろ]がっている。", "Thị trấn trải rộng lấy nhà ga làm trung tâm."], ["今回[こんかい]の試験[しけん]は文法[ぶんぽう]{を中心[ちゅうしん]に}出題[しゅつだい]される。", "Kỳ thi lần này chủ yếu ra đề ngữ pháp."]]],
      ["～をもとに（して）", "dựa vào, lấy … làm chất liệu", "N＋をもとに（して）", "Lấy N làm nguyên liệu, gợi ý để tạo ra cái mới.", [["この小説[しょうせつ]は作者[さくしゃ]の体験[たいけん]{をもとに}書[か]かれた。", "Tiểu thuyết này được viết dựa trên trải nghiệm của tác giả."], ["アンケートの結果[けっか]{をもとにして}、新[あたら]しい商品[しょうひん]を作[つく]った。", "Dựa vào kết quả khảo sát, chúng tôi làm sản phẩm mới."]], "→ ～に基[もと]づいて"],
      ["～に沿って", "dọc theo; theo đúng (kế hoạch, mong muốn)", "N＋に沿って/に沿った＋N", "", [["川[かわ]{に沿[そ]って}散歩[さんぽ]した。", "Tôi đi dạo dọc bờ sông."], ["計画[けいかく]{に沿[そ]って}、工事[こうじ]を進[すす]める。", "Tiến hành công trình theo đúng kế hoạch."]]],
      ["～をきっかけに・～を契機に", "nhân dịp, từ … mà bắt đầu", "N/Vたの＋をきっかけに/を契機に", "を契機に trang trọng hơn.", [["留学[りゅうがく]{をきっかけに}、料理[りょうり]を始[はじ]めた。", "Nhân dịp đi du học, tôi bắt đầu nấu ăn."], ["病気[びょうき]{を契機[けいき]に}、たばこをやめた。", "Nhân trận ốm, tôi bỏ thuốc lá."]]],
      ["～をこめて", "gửi gắm, chứa chan (tình cảm)", "N＋をこめて", "", [["心[こころ]{をこめて}手紙[てがみ]を書[か]いた。", "Tôi viết thư bằng cả tấm lòng."], ["感謝[かんしゃ]の気持[きも]ち{をこめて}、花[はな]を贈[おく]った。", "Tôi tặng hoa với lòng biết ơn."]]]
    ]
  },
  { id: "g8", no: 8, part: "Ⅰ", title: "無関係・無視", titleVi: "Bất kể, không bận tâm",
    points: [
      ["～にかかわらず・～にかかわりなく", "bất kể, không liên quan đến", "N（cặp đối lập）/Vる・Vない＋にかかわらず", "", [["経験[けいけん]のあるなし{にかかわらず}、誰[だれ]でも応募[おうぼ]できる。", "Bất kể có kinh nghiệm hay không, ai cũng có thể ứng tuyển."], ["天気[てんき]{にかかわらず}、試合[しあい]は行[おこな]われる。", "Bất kể thời tiết, trận đấu vẫn diễn ra."]]],
      ["～を問わず", "không kể, không phân biệt", "N＋を問わず", "", [["この仕事[しごと]は年齢[ねんれい]{を問[と]わず}、誰[だれ]でもできる。", "Công việc này ai cũng làm được, không kể tuổi tác."], ["この公園[こうえん]は昼夜[ちゅうや]{を問[と]わず}人[ひと]が多[おお]い。", "Công viên này đông người bất kể ngày đêm."]]],
      ["～もかまわず", "chẳng để ý, bất chấp", "N/普通形の＋もかまわず", "Thường mang ý phê phán.", [["彼[かれ]は人目[ひとめ]{もかまわず}泣[な]き出[だ]した。", "Anh ấy bật khóc bất chấp ánh mắt mọi người."], ["子[こ]どもは服[ふく]が汚[よご]れるの{もかまわず}、泥[どろ]の中[なか]で遊[あそ]んだ。", "Bọn trẻ chơi trong bùn chẳng để ý quần áo bẩn."]]],
      ["～はともかく（として）", "… thì khoan bàn đến", "N＋はともかく（として）", "Tạm gác một vấn đề để nói điều quan trọng hơn.", [["値段[ねだん]{はともかく}、デザインが気[き]に入[い]らない。", "Giá thì khoan nói, thiết kế tôi không thích."], ["結果[けっか]{はともかく}、最後[さいご]まで頑張[がんば]ったことが大切[たいせつ]だ。", "Kết quả thì chưa bàn, quan trọng là đã cố gắng đến cùng."]]],
      ["～はさておき", "… tạm gác lại", "N＋はさておき", "Gác chuyện này sang bên để chuyển sang chuyện chính.", [["冗談[じょうだん]{はさておき}、本題[ほんだい]に入[はい]りましょう。", "Đùa thì gác lại, vào vấn đề chính thôi."], ["費用[ひよう]の問題[もんだい]{はさておき}、まず計画[けいかく]を立[た]てよう。", "Chuyện chi phí để sau, trước hết hãy lập kế hoạch."]]]
    ]
  },
  { id: "g9", no: 9, part: "Ⅰ", title: "～について（対象）", titleVi: "Đối tượng, chủ đề",
    points: [
      ["～に関して", "liên quan đến, về", "N＋に関して/に関する＋N", "Trang trọng hơn について.", [["この件[けん]{に関[かん]して}、何[なに]か質問[しつもん]はありますか。", "Về việc này, có câu hỏi gì không?"], ["環境[かんきょう]{に関[かん]する}本[ほん]を読[よ]んでいる。", "Tôi đang đọc sách về môi trường."]], "≒ ～について"],
      ["～に対して", "đối với; trái lại", "N＋に対して/に対する＋N", "① Đối tượng của hành động, thái độ. ② (普通形＋のに対して) sự đối lập.", [["先生[せんせい]{に対[たい]して}失礼[しつれい]なことを言[い]ってはいけない。", "Không được nói lời thất lễ với thầy cô."], ["兄[あに]が静[しず]かな{のに対[たい]して}、弟[おとうと]はよく話[はな]す。", "Trái với anh trai ít nói, em trai lại nói nhiều."]]],
      ["～をめぐって", "xoay quanh (tranh luận, tranh chấp)", "N＋をめぐって/をめぐる＋N", "Thường đi với 議論・対立・争い.", [["新[あたら]しい空港[くうこう]の建設[けんせつ]{をめぐって}、意見[いけん]が分[わ]かれている。", "Ý kiến chia rẽ xoay quanh việc xây sân bay mới."], ["遺産[いさん]{をめぐる}争[あらそ]いが続[つづ]いている。", "Tranh chấp xoay quanh tài sản thừa kế vẫn tiếp diễn."]]],
      ["～にこたえて", "đáp lại, đáp ứng", "N＋にこたえて/にこたえる＋N", "Đáp lại yêu cầu, kỳ vọng.", [["ファンの声[こえ]{にこたえて}、もう一曲[いっきょく]歌[うた]った。", "Đáp lại tiếng gọi của người hâm mộ, cô ấy hát thêm một bài."], ["両親[りょうしん]の期待[きたい]{にこたえて}、医者[いしゃ]になった。", "Đáp lại kỳ vọng của bố mẹ, anh ấy trở thành bác sĩ."]]],
      ["～に向けて", "hướng tới (mục tiêu)", "N＋に向けて/に向けた＋N", "", [["大会[たいかい]{に向[む]けて}、毎日[まいにち]練習[れんしゅう]している。", "Tôi luyện tập mỗi ngày hướng tới giải đấu."], ["新[あたら]しい店[みせ]の開店[かいてん]{に向[む]けた}準備[じゅんび]が始[はじ]まった。", "Công tác chuẩn bị cho việc khai trương cửa hàng mới đã bắt đầu."]]]
    ]
  },
  { id: "g10", no: 10, part: "Ⅰ", title: "～から（理由）", titleVi: "Lý do, nguyên nhân",
    points: [
      ["～ことから", "vì (căn cứ vào việc) …", "普通形（Aな-な/である・Nである）＋ことから", "Nêu căn cứ, lý do (văn viết); hay dùng để giải thích nguồn gốc tên gọi.", [["富士山[ふじさん]が見[み]える{ことから}、この町[まち]は富士見町[ふじみちょう]と呼[よ]ばれている。", "Vì nhìn thấy được núi Phú Sĩ nên thị trấn này được gọi là Fujimi."], ["指紋[しもん]が一致[いっち]した{ことから}、彼[かれ]が犯人[はんにん]だとわかった。", "Từ việc dấu vân tay trùng khớp, biết được hắn là thủ phạm."]]],
      ["～ばかりに", "chỉ vì … (mà dẫn đến kết quả xấu)", "普通形（Aな-な・Nである）＋ばかりに", "Hối tiếc về kết quả không mong muốn.", [["嘘[うそ]をついた{ばかりに}、信用[しんよう]をなくした。", "Chỉ vì nói dối mà mất uy tín."], ["お金[かね]がない{ばかりに}、大学[だいがく]に行[い]けなかった。", "Chỉ vì không có tiền mà không học được đại học."]]],
      ["～あまり（に）", "vì quá …", "Vる/Vた・Aな-な・Nの＋あまり（に）", "Mức độ quá cao dẫn đến kết quả không bình thường.", [["緊張[きんちょう]の{あまり}、何[なに]も言[い]えなかった。", "Vì quá căng thẳng mà không nói được gì."], ["心配[しんぱい]する{あまり}、眠[ねむ]れなくなった。", "Vì quá lo lắng mà mất ngủ."]]],
      ["～だけに", "chính vì … nên (càng)", "普通形（Aな-な・N）＋だけに", "Vì lý do đặc biệt nên kết quả càng tương xứng (hoặc càng trái ngược).", [["期待[きたい]していた{だけに}、がっかりした。", "Chính vì đã kỳ vọng nên càng thất vọng."], ["彼[かれ]は留学[りゅうがく]していた{だけに}、英語[えいご]が上手[じょうず]だ。", "Chính vì từng du học nên anh ấy giỏi tiếng Anh."]]]
    ]
  },
  { id: "g11", no: 11, part: "Ⅱ", title: "～ないことには（条件）", titleVi: "Điều kiện",
    points: [
      ["～ないことには", "nếu không … thì không", "Vない・Aい-くない・Aな/N-でない＋ことには", "Vế sau là phủ định, không thể.", [["実際[じっさい]に会[あ]って話[はな]さ{ないことには}、彼[かれ]の気持[きも]ちはわからない。", "Nếu không gặp trực tiếp nói chuyện thì không hiểu được cảm xúc của anh ấy."], ["お金[かね]が{ないことには}、何[なに]もできない。", "Không có tiền thì chẳng làm được gì."]]],
      ["～ない限り", "chừng nào không …, trừ khi", "Vない＋限り", "", [["練習[れんしゅう]し{ない限[かぎ]り}、上手[じょうず]にはならない。", "Chừng nào không luyện tập thì không giỏi lên được."], ["雨[あめ]が降[ふ]ら{ない限[かぎ]り}、明日[あした]は出発[しゅっぱつ]する。", "Trừ khi trời mưa, mai chúng ta khởi hành."]], "→ ～限り"],
      ["～さえ～ば", "chỉ cần … là", "Vます＋さえすれば・N＋さえ＋Vば", "", [["この薬[くすり]を飲[の]み{さえすれば}、すぐ治[なお]る。", "Chỉ cần uống thuốc này là khỏi ngay."], ["時間[じかん]{さえあれば}、もっと旅行[りょこう]したい。", "Chỉ cần có thời gian là tôi muốn đi du lịch nhiều hơn."]]],
      ["～ものなら", "nếu có thể …; (ようものなら) nếu lỡ … thì", "V可能形＋ものなら／V意向形＋ものなら", "① Mong muốn khó thực hiện. ② Nếu lỡ làm thì hậu quả nghiêm trọng.", [["できる{ものなら}、もう一度[いちど]学生[がくせい]時代[じだい]に戻[もど]りたい。", "Nếu có thể, tôi muốn quay lại thời sinh viên."], ["社長[しゃちょう]に反対[はんたい]しよう{ものなら}、すぐに首[くび]になる。", "Lỡ mà phản đối giám đốc thì bị đuổi việc ngay."]]],
      ["～としたら・～とすれば", "giả sử, nếu như", "普通形＋としたら/とすれば", "", [["もし宝[たから]くじが当[あ]たった{としたら}、何[なに]を買[か]いますか。", "Giả sử trúng xổ số, bạn sẽ mua gì?"], ["彼[かれ]が言[い]ったことが本当[ほんとう]だ{とすれば}、大変[たいへん]なことだ。", "Nếu điều anh ấy nói là thật thì đó là chuyện nghiêm trọng."]]]
    ]
  },
  { id: "g12", no: 12, part: "Ⅱ", title: "～ものの（逆接）", titleVi: "Tuy … nhưng",
    points: [
      ["～ものの", "tuy … nhưng", "普通形（Aな-な/である・Nである）＋ものの", "Vế sau trái với điều dự đoán từ vế trước.", [["大学[だいがく]は卒業[そつぎょう]した{ものの}、仕事[しごと]が見[み]つからない。", "Tuy đã tốt nghiệp đại học nhưng không tìm được việc."], ["買[か]った{ものの}、一度[いちど]も使[つか]っていない。", "Tuy đã mua nhưng chưa dùng lần nào."]]],
      ["～にもかかわらず", "mặc dù … (vậy mà)", "普通形（Aな/N-である）＋にもかかわらず", "Văn viết; kết quả bất ngờ, trái lẽ thường.", [["雨[あめ]{にもかかわらず}、多[おお]くの人[ひと]が集[あつ]まった。", "Mặc dù mưa, nhiều người vẫn tập trung."], ["彼[かれ]は熱[ねつ]がある{にもかかわらず}、出勤[しゅっきん]した。", "Mặc dù bị sốt, anh ấy vẫn đi làm."]]],
      ["～ながら（も）", "tuy … nhưng", "Vます/Vない・Aい・Aな・N＋ながら（も）", "", [["狭[せま]い{ながらも}、自分[じぶん]の家[いえ]が持[も]てて嬉[うれ]しい。", "Tuy chật nhưng có được nhà riêng thật vui."], ["悪[わる]いと知[し]り{ながら}、嘘[うそ]をついた。", "Biết là xấu nhưng vẫn nói dối."]]],
      ["～くせに", "vậy mà (chê trách)", "普通形（Aな-な・Nの）＋くせに", "Mang sắc thái phê phán; chủ ngữ hai vế giống nhau.", [["知[し]っている{くせに}、教[おし]えてくれない。", "Biết mà không chịu nói cho tôi."], ["自分[じぶん]ではできない{くせに}、人[ひと]には文句[もんく]ばかり言[い]う。", "Bản thân không làm được vậy mà toàn chê người khác."]]],
      ["～といっても", "tuy nói là … nhưng (thực ra không bao nhiêu)", "普通形＋といっても", "Điều chỉnh mức độ thấp hơn điều người nghe có thể nghĩ.", [["料理[りょうり]ができる{といっても}、簡単[かんたん]なものだけです。", "Nói là biết nấu ăn nhưng chỉ món đơn giản thôi."], ["休[やす]みがある{といっても}、二日[ふつか]だけだ。", "Nói là có kỳ nghỉ nhưng chỉ hai ngày thôi."]]]
    ]
  },
  { id: "g13", no: 13, part: "Ⅱ", title: "～わけだ", titleVi: "Các mẫu với わけ, こと",
    points: [
      ["～わけだ", "thảo nào, hèn chi; tức là", "普通形（Aな-な/である・Nの/である）＋わけだ", "Kết luận hợp lý rút ra từ sự việc.", [["窓[まど]が開[あ]いている。寒[さむ]い{わけだ}。", "Cửa sổ đang mở. Thảo nào lạnh."], ["十年[じゅうねん]も日本[にほん]にいたのか。日本語[にほんご]が上手[じょうず]な{わけだ}。", "Ở Nhật mười năm à. Hèn chi giỏi tiếng Nhật."]]],
      ["～わけではない", "không hẳn là …", "普通形（Aな-な・Nの）＋わけではない", "Phủ định một phần.", [["肉[にく]が嫌[きら]いな{わけではない}が、あまり食[た]べない。", "Không phải tôi ghét thịt, nhưng ít ăn."], ["高[たか]い物[もの]がいつもいい{わけではない}。", "Đồ đắt không phải lúc nào cũng tốt."]]],
      ["～わけがない", "không lẽ nào, không thể nào", "普通形（Aな-な・Nの）＋わけがない", "Phủ định mạnh dựa trên lý lẽ.", [["あんなに練習[れんしゅう]したんだから、負[ま]ける{わけがない}。", "Đã luyện tập đến thế thì không thể nào thua."], ["彼[かれ]がそんなことを言[い]う{わけがない}。", "Anh ấy không đời nào nói vậy."]], "≒ ～はずがない"],
      ["～わけにはいかない", "không thể (vì đạo lý, hoàn cảnh)", "Vる＋わけにはいかない", "Không thể làm dù muốn.", [["明日[あした]は試験[しけん]だから、遊[あそ]んでいる{わけにはいかない}。", "Mai thi rồi nên không thể ngồi chơi được."], ["大切[たいせつ]な会議[かいぎ]なので、休[やす]む{わけにはいかない}。", "Cuộc họp quan trọng nên không thể nghỉ."]]],
      ["～ことはない", "không cần phải …", "Vる＋ことはない", "Khuyên ai đó không cần làm.", [["簡単[かんたん]な手術[しゅじゅつ]だから、心配[しんぱい]する{ことはない}。", "Phẫu thuật đơn giản nên không cần lo."], ["わざわざ来[く]る{ことはない}よ。電話[でんわ]で十分[じゅうぶん]だ。", "Không cần cất công đến đâu. Gọi điện là đủ."]]]
    ]
  },
  { id: "g14", no: 14, part: "Ⅱ", title: "～っこない（否定・可能性）", titleVi: "Phủ định, khả năng",
    points: [
      ["～っこない", "không đời nào (văn nói)", "Vます＋っこない", "Phủ định mạnh khả năng xảy ra; dùng trong hội thoại.", [["こんな難[むずか]しい問題[もんだい]、解[と]け{っこない}よ。", "Bài khó thế này không đời nào giải được."], ["一日[いちにち]で終[お]わり{っこない}。", "Một ngày không đời nào xong."]], "≒ ～わけがない"],
      ["～ようがない", "không có cách nào …", "Vます＋ようがない", "Muốn làm nhưng không có phương pháp.", [["連絡先[れんらくさき]がわからないので、連絡[れんらく]し{ようがない}。", "Không biết địa chỉ liên lạc nên chẳng có cách nào liên lạc."], ["ここまで壊[こわ]れたら、直[なお]し{ようがない}。", "Hỏng đến thế này thì không cách nào sửa được."]]],
      ["～かねる", "khó lòng, không thể (từ chối lịch sự)", "Vます＋かねる", "Từ chối khéo trong công việc.", [["そのご質問[しつもん]にはお答[こた]えし{かねます}。", "Tôi khó có thể trả lời câu hỏi đó."], ["この意見[いけん]には賛成[さんせい]し{かねる}。", "Tôi khó có thể tán thành ý kiến này."]], "⇔ ～かねない"],
      ["～かねない", "có thể sẽ (điều xấu)", "Vます＋かねない", "Lo ngại khả năng kết quả xấu.", [["そんなにスピードを出[だ]したら、事故[じこ]を起[お]こし{かねない}。", "Chạy nhanh thế thì có thể gây tai nạn."], ["彼[かれ]なら、約束[やくそく]を忘[わす]れ{かねない}。", "Anh ta thì có khi quên hẹn lắm."]]],
      ["～おそれがある", "e là, có nguy cơ", "Vる・Nの＋おそれがある", "Văn viết, tin tức; khả năng điều xấu.", [["台風[たいふう]が上陸[じょうりく]する{おそれがある}。", "Có nguy cơ bão đổ bộ."], ["このままでは、川[かわ]があふれる{おそれがある}。", "Cứ thế này sông có nguy cơ tràn bờ."]]],
      ["～ないことはない", "không phải là không …", "Vない・Aい-くない＋ことはない", "Khẳng định yếu: có khả năng nhưng không hoàn toàn.", [["急[いそ]げば、間[ま]に合[あ]わ{ないことはない}。", "Nếu khẩn trương thì không phải là không kịp."], ["辛[から]い物[もの]も食[た]べられ{ないことはない}が、あまり好[す]きではない。", "Đồ cay không phải là không ăn được, nhưng tôi không thích lắm."]]]
    ]
  },
  { id: "g15", no: 15, part: "Ⅱ", title: "～に違いない（推量・確信）", titleVi: "Phỏng đoán, khẳng định",
    points: [
      ["～に違いない", "chắc chắn là", "普通形（Aな/N）＋に違いない", "Phỏng đoán chắc chắn dựa trên căn cứ.", [["電気[でんき]が消[き]えている。彼[かれ]は出[で]かけた{に違[ちが]いない}。", "Đèn tắt rồi. Chắc chắn anh ấy đã ra ngoài."], ["あの人[ひと]が犯人[はんにん]{に違[ちが]いない}。", "Người đó chắc chắn là thủ phạm."]]],
      ["～に相違ない", "chắc chắn là (văn viết)", "普通形（Aな/N）＋に相違ない", "Trang trọng hơn に違いない.", [["これは本人[ほんにん]が書[か]いたもの{に相違[そうい]ない}。", "Đây chắc chắn là do chính người đó viết."], ["彼[かれ]の話[はなし]は事実[じじつ]{に相違[そうい]ない}。", "Câu chuyện của anh ấy chắc chắn là sự thật."]]],
      ["～に決まっている", "nhất định là (chủ quan)", "普通形（Aな/N）＋に決まっている", "Văn nói, khẳng định chủ quan mạnh.", [["そんなに安[やす]いなら、偽物[にせもの]{に決[き]まっている}。", "Rẻ thế thì chắc chắn là hàng giả."], ["毎日[まいにち]遊[あそ]んでいたら、試験[しけん]に落[お]ちる{に決[き]まっている}。", "Ngày nào cũng chơi thì chắc chắn thi trượt."]]],
      ["～とは限らない", "không hẳn là, chưa chắc", "普通形＋とは限らない", "Thường đi với 必ずしも・いつも.", [["お金[かね]があれば幸[しあわ]せだ{とは限[かぎ]らない}。", "Có tiền chưa chắc đã hạnh phúc."], ["日本人[にほんじん]がみんな敬語[けいご]が上手[じょうず]だ{とは限[かぎ]らない}。", "Không phải người Nhật nào cũng giỏi kính ngữ."]]],
      ["～というものではない", "không phải cứ … là", "普通形＋というものではない", "Phủ định một quan niệm thường gặp.", [["勉強[べんきょう]は長[なが]くやればいい{というものではない}。", "Học không phải cứ học lâu là tốt."], ["高[たか]ければ売[う]れる{というものではない}。", "Không phải cứ đắt là bán chạy."]]],
      ["～ないとも限らない", "không phải là không có khả năng", "Vない＋とも限らない", "Có khả năng xảy ra nên cần đề phòng.", [["地震[じしん]が起[お]き{ないとも限[かぎ]らない}から、水[みず]を用意[ようい]しておこう。", "Không phải là không có động đất, nên hãy chuẩn bị sẵn nước."], ["事故[じこ]に遭[あ]わ{ないとも限[かぎ]らない}ので、保険[ほけん]に入[はい]った。", "Không loại trừ khả năng gặp tai nạn nên tôi đã mua bảo hiểm."]]]
    ]
  },
  { id: "g16", no: 16, part: "Ⅱ", title: "～っぽい（様子）", titleVi: "Dáng vẻ, khuynh hướng",
    points: [
      ["～っぽい", "có vẻ, hay (tính chất)", "Vます・Aい-い・N＋っぽい", "Văn nói; thường mang ý chê.", [["彼[かれ]は怒[おこ]り{っぽい}。", "Anh ấy dễ nổi nóng."], ["この服[ふく]は子[こ]ども{っぽい}。", "Bộ đồ này trông trẻ con."]]],
      ["～がち", "hay, thường dễ (điều không tốt)", "Vます・N＋がち", "", [["冬[ふゆ]は風邪[かぜ]をひき{がち}だ。", "Mùa đông hay bị cảm."], ["最近[さいきん]、彼[かれ]は学校[がっこう]を休[やす]み{がち}だ。", "Dạo này cậu ấy hay nghỉ học."]]],
      ["～気味", "hơi, có vẻ (trạng thái)", "Vます・N＋気味", "Mức độ nhẹ.", [["風邪[かぜ]{気味[ぎみ]}で、少[すこ]し熱[ねつ]がある。", "Hơi bị cảm, có chút sốt."], ["最近[さいきん]、太[ふと]り{気味[ぎみ]}だ。", "Dạo này có vẻ hơi béo lên."]]],
      ["～げ", "có vẻ (cảm xúc nhìn từ bên ngoài)", "Aい-い・Aな＋げ", "", [["彼女[かのじょ]は寂[さび]し{げ}な顔[かお]をしていた。", "Cô ấy có vẻ mặt buồn bã."], ["子[こ]どもたちは楽[たの]し{げ}に遊[あそ]んでいる。", "Bọn trẻ chơi đùa có vẻ rất vui."]]],
      ["～向き・～向け", "phù hợp với (向き); dành cho (向け)", "N＋向き/向け", "向き: tự nhiên phù hợp; 向け: được làm ra nhắm tới đối tượng.", [["この料理[りょうり]は簡単[かんたん]で、初心者[しょしんしゃ]{向[む]き}だ。", "Món này đơn giản, hợp với người mới."], ["これは子[こ]ども{向[む]け}の番組[ばんぐみ]だ。", "Đây là chương trình dành cho trẻ em."]]]
    ]
  },
  { id: "g17", no: 17, part: "Ⅱ", title: "～こそ（強調）", titleVi: "Nhấn mạnh",
    points: [
      ["～こそ", "chính (là) …", "N/Vて＋こそ", "Nhấn mạnh, khác với những cái khác.", [["今年[ことし]{こそ}、日本語能力試験[にほんごのうりょくしけん]に合格[ごうかく]したい。", "Năm nay nhất định tôi muốn đỗ kỳ thi năng lực tiếng Nhật."], ["苦労[くろう]して{こそ}、成功[せいこう]の喜[よろこ]びがわかる。", "Chính vì vất vả mới hiểu được niềm vui thành công."]]],
      ["～さえ", "ngay cả, thậm chí", "N（+助詞）＋さえ", "Nêu ví dụ cực đoan.", [["忙[いそが]しくて、食事[しょくじ]をする時間[じかん]{さえ}ない。", "Bận đến mức ngay cả thời gian ăn cũng không có."], ["そんなことは子[こ]ども{でさえ}知[し]っている。", "Chuyện đó ngay cả trẻ con cũng biết."]], "≒ ～すら"],
      ["～まで", "đến cả, thậm chí", "N＋まで", "Thêm vào một điều vượt mức bình thường.", [["親友[しんゆう]{まで}私[わたし]を疑[うたが]った。", "Đến cả bạn thân cũng nghi ngờ tôi."], ["雨[あめ]だけでなく、雷[かみなり]{まで}鳴[な]り出[だ]した。", "Không chỉ mưa, đến sấm cũng bắt đầu nổ."]]],
      ["～として～ない", "không một … nào", "一＋助数詞＋として＋～ない", "", [["一人[ひとり]{として}反対[はんたい]する人[ひと]はいなかった。", "Không một ai phản đối."], ["一日[いちにち]{として}休[やす]んだことはない。", "Chưa từng nghỉ một ngày nào."]]],
      ["～なんて", "… như thế (ngạc nhiên, coi nhẹ)", "普通形・N＋なんて", "", [["彼[かれ]が会社[かいしゃ]を辞[や]める{なんて}、信[しん]じられない。", "Anh ấy nghỉ việc ư, không thể tin được."], ["勉強[べんきょう]{なんて}したくない。", "Học hành gì chứ, chẳng muốn."]]]
    ]
  },
  { id: "g18", no: 18, part: "Ⅱ", title: "～ことに（感情）", titleVi: "Cảm xúc",
    points: [
      ["～ことに", "thật là … (cảm xúc của người nói)", "Vた・Aい・Aな-な＋ことに", "Nêu cảm xúc trước rồi mới kể sự việc.", [["残念[ざんねん]な{ことに}、試合[しあい]は中止[ちゅうし]になった。", "Thật đáng tiếc, trận đấu bị huỷ."], ["驚[おどろ]いた{ことに}、彼[かれ]は一人[ひとり]で全部[ぜんぶ]作[つく]ったそうだ。", "Thật ngạc nhiên, nghe nói anh ấy tự làm hết một mình."]]],
      ["～ものだ（感慨・回想）", "thật là …; (Vたものだ) ngày xưa thường", "普通形＋ものだ", "Bày tỏ cảm thán hoặc hồi tưởng.", [["子[こ]どものころは、よくこの川[かわ]で遊[あそ]んだ{ものだ}。", "Hồi nhỏ tôi hay chơi ở con sông này."], ["時間[じかん]がたつのは早[はや]い{ものだ}。", "Thời gian trôi nhanh thật."]]],
      ["～ことか", "biết bao, biết mấy", "疑問詞＋普通形＋ことか", "Nhấn mạnh cảm xúc mạnh, đi với どんなに・何度.", [["合格[ごうかく]の知[し]らせを聞[き]いて、どんなに嬉[うれ]しかった{ことか}。", "Nghe tin đỗ, tôi đã vui biết bao."], ["何度[なんど]注意[ちゅうい]した{ことか}。", "Đã nhắc nhở biết bao nhiêu lần."]]],
      ["～ずにはいられない", "không thể không …", "Vない（～ず）＋にはいられない", "Không kìm được hành động, cảm xúc.", [["その映画[えいが]を見[み]て、泣[な]か{ずにはいられなかった}。", "Xem bộ phim đó tôi không thể không khóc."], ["困[こま]っている人[ひと]を見[み]ると、助[たす]け{ずにはいられない}。", "Thấy người gặp khó, tôi không thể không giúp."]]],
      ["～てしょうがない・～てたまらない", "… không chịu nổi", "Vて・Aい-くて・Aな-で＋しょうがない/たまらない", "Cảm giác, mong muốn rất mạnh.", [["今日[きょう]は暑[あつ]く{てたまらない}。", "Hôm nay nóng không chịu nổi."], ["彼女[かのじょ]に会[あ]いたく{てしょうがない}。", "Tôi muốn gặp cô ấy không chịu được."]]],
      ["～てならない", "… vô cùng (cảm xúc tự trào lên)", "Vて・Aい-くて・Aな-で＋ならない", "Hay đi với 気がする・思われる・心配.", [["将来[しょうらい]のことが心配[しんぱい]{でならない}。", "Tôi lo lắng vô cùng về tương lai."], ["母[はは]の言葉[ことば]が思[おも]い出[だ]され{てならない}。", "Lời của mẹ cứ hiện về trong tôi."]]]
    ]
  },
  { id: "g19", no: 19, part: "Ⅱ", title: "～ざるを得ない（義務・当然）", titleVi: "Bắt buộc, nên làm",
    points: [
      ["～ざるを得ない", "đành phải, buộc phải", "Vない（～ざる）＋を得ない（する→せざるを得ない）", "Không muốn nhưng không có cách khác.", [["台風[たいふう]で、旅行[りょこう]を中止[ちゅうし]せ{ざるを得[え]ない}。", "Vì bão nên buộc phải huỷ chuyến đi."], ["上司[じょうし]の命令[めいれい]なので、やら{ざるを得[え]ない}。", "Lệnh của cấp trên nên đành phải làm."]]],
      ["～ないわけにはいかない", "không thể không …", "Vない＋わけにはいかない", "Vì nghĩa vụ, đạo lý, hoàn cảnh.", [["明日[あした]は大事[だいじ]な試験[しけん]だから、勉強[べんきょう]し{ないわけにはいかない}。", "Mai thi quan trọng nên không thể không học."], ["招待[しょうたい]されたので、行[い]か{ないわけにはいかない}。", "Được mời rồi nên không thể không đi."]], "→ ～わけにはいかない"],
      ["～べきだ・～べきではない", "nên, phải; không nên", "Vる（する→すべき）＋べきだ", "Ý kiến, nghĩa vụ theo lẽ phải.", [["約束[やくそく]は守[まも]る{べきだ}。", "Lời hứa thì nên giữ."], ["人[ひと]の悪口[わるぐち]を言[い]う{べきではない}。", "Không nên nói xấu người khác."]]],
      ["～ものではない", "không nên (theo lẽ thường)", "Vる＋ものではない", "Lời khuyên theo chuẩn mực xã hội.", [["人[ひと]の手紙[てがみ]を勝手[かって]に読[よ]む{ものではない}。", "Không nên tự tiện đọc thư người khác."], ["目上[めうえ]の人[ひと]にそんな言[い]い方[かた]をする{ものではない}。", "Không nên ăn nói như vậy với người trên."]]],
      ["～に越したことはない", "tốt nhất là …", "普通形（Aな/N）＋に越したことはない", "Đương nhiên là tốt hơn.", [["健康[けんこう]のためには、運動[うんどう]する{に越[こ]したことはない}。", "Vì sức khoẻ thì tốt nhất là vận động."], ["値段[ねだん]は安[やす]い{に越[こ]したことはない}。", "Giá thì rẻ là tốt nhất rồi."]]],
      ["～までもない", "không cần thiết phải …", "Vる＋までもない", "Việc quá hiển nhiên, đơn giản.", [["そんな簡単[かんたん]なことは、説明[せつめい]する{までもない}。", "Chuyện đơn giản thế không cần giải thích."], ["言[い]う{までもなく}、健康[けんこう]は大切[たいせつ]だ。", "Khỏi phải nói, sức khoẻ rất quan trọng."]]]
    ]
  },
  { id: "g20", no: 20, part: "Ⅱ", title: "～くらいだ（程度・比較）", titleVi: "Mức độ, so sánh",
    points: [
      ["～くらい（ぐらい）だ", "đến mức …", "普通形（Aな-な）＋くらいだ", "Nêu ví dụ để chỉ mức độ.", [["疲[つか]れて、一歩[いっぽ]も歩[ある]けない{くらいだ}。", "Mệt đến mức không đi nổi một bước."], ["泣[な]きたい{くらい}うれしかった。", "Vui đến mức muốn khóc."]]],
      ["～ほど", "đến mức; càng … càng", "普通形（Aな-な）＋ほど", "(～ば～ほど) càng … càng.", [["死[し]ぬ{ほど}笑[わら]った。", "Cười muốn chết."], ["考[かんが]えれば考[かんが]える{ほど}、わからなくなる。", "Càng nghĩ càng không hiểu."]]],
      ["～ほど～はない", "không có … nào bằng", "N＋ほど＋N＋はない", "So sánh nhất theo cảm nhận.", [["家族[かぞく]{ほど}大切[たいせつ]なものはない。", "Không có gì quan trọng bằng gia đình."], ["今年[ことし]の夏[なつ]{ほど}暑[あつ]い夏[なつ]はなかった。", "Chưa có mùa hè nào nóng như năm nay."]]],
      ["～に限る", "… là nhất", "Vる/Vない・N＋に限る", "Ý kiến chủ quan của người nói.", [["疲[つか]れたときは寝[ね]る{に限[かぎ]る}。", "Khi mệt thì ngủ là nhất."], ["夏[なつ]は冷[つめ]たいビール{に限[かぎ]る}。", "Mùa hè thì bia lạnh là nhất."]]],
      ["～くらいなら", "nếu phải … thì thà", "Vる＋くらいなら", "Vế sau: thà làm việc khác còn hơn.", [["あんな人[ひと]に頼[たの]む{くらいなら}、自分[じぶん]でやったほうがいい。", "Nếu phải nhờ người như thế thì thà tự làm còn hơn."], ["途中[とちゅう]でやめる{くらいなら}、最初[さいしょ]から始[はじ]めないほうがいい。", "Nếu bỏ giữa chừng thì thà đừng bắt đầu."]]],
      ["～に比べて", "so với", "N＋に比べて", "", [["去年[きょねん]{に比[くら]べて}、今年[ことし]は雪[ゆき]が多[おお]い。", "So với năm ngoái, năm nay tuyết nhiều hơn."], ["都会[とかい]{に比[くら]べて}、田舎[いなか]は物価[ぶっか]が安[やす]い。", "So với thành thị, nông thôn vật giá rẻ hơn."]]]
    ]
  },
  { id: "g21", no: 21, part: "Ⅱ", title: "～にとって（立場・視点）", titleVi: "Lập trường, góc nhìn",
    points: [
      ["～にとって", "đối với (người đánh giá)", "N＋にとって", "Vế sau là đánh giá, nhận xét.", [["私[わたし]{にとって}、家族[かぞく]が一番[いちばん]大切[たいせつ]だ。", "Với tôi, gia đình là quan trọng nhất."], ["この問題[もんだい]は子[こ]ども{にとって}難[むずか]しすぎる。", "Vấn đề này quá khó đối với trẻ em."]], "→ ～に対して"],
      ["～として", "với tư cách là", "N＋として", "", [["彼[かれ]は通訳[つうやく]{として}会議[かいぎ]に参加[さんか]した。", "Anh ấy tham gia cuộc họp với tư cách phiên dịch."], ["親[おや]{として}、子[こ]どもの将来[しょうらい]が心配[しんぱい]だ。", "Là cha mẹ, tôi lo cho tương lai của con."]]],
      ["～からすると・～からすれば", "nhìn từ góc độ, xét từ", "N＋からすると/からすれば", "Căn cứ hoặc lập trường để phán đoán.", [["子[こ]どもの立場[たちば]{からすれば}、親[おや]の言葉[ことば]は厳[きび]しすぎる。", "Nhìn từ phía con cái, lời bố mẹ quá nghiêm khắc."], ["この足跡[あしあと]の大[おお]きさ{からすると}、犯人[はんにん]は大人[おとな]だ。", "Xét từ kích cỡ dấu chân này, thủ phạm là người lớn."]]],
      ["～からいうと", "xét về mặt", "N＋からいうと/からいえば", "Xét theo một tiêu chí.", [["値段[ねだん]{からいうと}、こちらのほうがお得[とく]だ。", "Xét về giá, cái này lợi hơn."], ["経験[けいけん]{からいえば}、彼[かれ]がリーダーに向[む]いている。", "Xét về kinh nghiệm, anh ấy hợp làm trưởng nhóm."]]],
      ["～から見ると", "nhìn từ, theo con mắt của", "N＋から見ると/から見れば", "", [["外国人[がいこくじん]{から見[み]ると}、日本[にほん]の習慣[しゅうかん]は不思議[ふしぎ]なことが多[おお]い。", "Nhìn từ con mắt người nước ngoài, phong tục Nhật có nhiều điều lạ."], ["大人[おとな]{から見[み]れば}小[ちい]さなことでも、子[こ]どもには大事[だいじ]な問題[もんだい]だ。", "Với người lớn là chuyện nhỏ, nhưng với trẻ con là chuyện lớn."]]]
    ]
  },
  { id: "g22", no: 22, part: "Ⅲ", title: "～ということだ（伝聞）", titleVi: "Truyền đạt, nghe nói",
    points: [
      ["～ということだ", "nghe nói là; tức là", "普通形＋ということだ", "① Truyền đạt thông tin. ② Kết luận, giải thích.", [["天気予報[てんきよほう]によると、明日[あした]は雪[ゆき]が降[ふ]る{ということだ}。", "Theo dự báo, nghe nói mai có tuyết."], ["電話[でんわ]に出[で]ないのは、留守[るす]だ{ということだ}。", "Không nghe máy tức là đi vắng."]]],
      ["～とのことだ", "nghe nói là (chuyển lời, trang trọng)", "普通形＋とのことだ", "Thường dùng để chuyển lời nhắn trong công việc.", [["田中[たなか]さんから電話[でんわ]があって、少[すこ]し遅[おく]れる{とのことです}。", "Anh Tanaka gọi điện, nói là sẽ đến muộn một chút."], ["部長[ぶちょう]は今日[きょう]はもう戻[もど]らない{とのことです}。", "Trưởng phòng nhắn hôm nay sẽ không quay lại nữa."]]],
      ["～とか", "nghe đâu, hình như (văn nói)", "普通形＋とか", "Truyền đạt không chắc chắn.", [["来月[らいげつ]、駅前[えきまえ]に新[あたら]しいデパートができる{とか}。", "Nghe đâu tháng sau trước ga sẽ có trung tâm thương mại mới."], ["彼女[かのじょ]、来年[らいねん]結婚[けっこん]する{とか}。", "Nghe đâu năm sau cô ấy sẽ kết hôn."]]],
      ["～って", "nghe nói, (người ta) bảo (văn nói)", "普通形＋って", "", [["明日[あした]は休[やす]みだ{って}。", "Nghe nói mai được nghỉ."], ["山田[やまだ]さん、会社[かいしゃ]を辞[や]める{って}。", "Nghe bảo anh Yamada sắp nghỉ việc."]]],
      ["～んだって", "nghe nói … đấy (văn nói, thân mật)", "普通形（Aな/N-な）＋んだって", "", [["あの店[みせ]、来週[らいしゅう]閉店[へいてん]する{んだって}。", "Quán đó nghe nói tuần sau đóng cửa đấy."], ["彼[かれ]、病気[びょうき]な{んだって}。", "Nghe nói anh ấy bị ốm đấy."]]],
      ["～という", "nghe nói, tương truyền (văn viết)", "普通形＋という", "Dùng khi kể truyền thuyết, câu chuyện.", [["この寺[てら]は千年前[せんねんまえ]に建[た]てられた{という}。", "Tương truyền ngôi chùa này được xây từ nghìn năm trước."], ["昔[むかし]、この山[やま]には鬼[おに]が住[す]んでいた{という}。", "Tương truyền ngày xưa trên núi này có quỷ sinh sống."]]]
    ]
  },
  { id: "g23", no: 23, part: "Ⅲ", title: "～ようではないか（意志・願望）", titleVi: "Ý chí, mong muốn",
    points: [
      ["～ようではないか", "chúng ta hãy cùng …", "V意向形＋ではないか", "Kêu gọi mọi người (trang trọng, diễn thuyết).", [["みんなで協力[きょうりょく]して、町[まち]をきれいにし{ようではないか}。", "Mọi người hãy cùng hợp sức làm sạch thị trấn."], ["最後[さいご]まで頑張[がんば]ろ{うではないか}。", "Chúng ta hãy cùng cố gắng đến cùng."]]],
      ["～（よ）うか～まいか", "nên … hay không", "V意向形＋か＋Vる＋まいか", "Phân vân giữa làm và không làm.", [["留学[りゅうがく]しよ{うかするまいか}迷[まよ]っている。", "Tôi đang phân vân có nên đi du học hay không."], ["彼[かれ]に本当[ほんとう]のことを言[い]お{うか言[い]うまいか}悩[なや]んだ。", "Tôi băn khoăn có nên nói sự thật với anh ấy hay không."]]],
      ["～まい", "quyết không …; chắc không", "Vる＋まい（する→するまい/すまい）", "① Ý chí phủ định. ② Phỏng đoán phủ định.", [["もう二度[にど]と遅刻[ちこく]する{まい}と決[き]めた。", "Tôi quyết sẽ không bao giờ đến muộn nữa."], ["この雨[あめ]では、彼[かれ]は来[く]る{まい}。", "Mưa thế này chắc anh ấy không đến."]]],
      ["～ものか", "đời nào, quyết không", "普通形（Aな-な・Nな）＋ものか", "Phủ định mạnh (văn nói: もんか).", [["あんな店[みせ]、二度[にど]と行[い]く{ものか}。", "Quán đó đời nào tôi đến lần nữa."], ["こんな簡単[かんたん]な試合[しあい]で負[ま]ける{ものか}。", "Trận dễ thế này đời nào thua."]]],
      ["～ないものか", "không có cách nào … sao (mong mỏi)", "Vない＋ものか/ものだろうか", "Mong muốn tìm ra cách để thực hiện.", [["もっと安[やす]く旅行[りょこう]でき{ないものか}。", "Không có cách nào đi du lịch rẻ hơn sao."], ["この渋滞[じゅうたい]、何[なん]とかなら{ないものだろうか}。", "Vụ tắc đường này không có cách nào giải quyết sao."]]],
      ["～たいものだ・～てほしいものだ", "thật muốn …; thật mong …", "Vます＋たいものだ・Vて＋ほしいものだ", "Mong ước mạnh, cảm khái.", [["一度[いちど]でいいから、宇宙[うちゅう]に行[い]き{たいものだ}。", "Một lần thôi cũng được, thật muốn bay vào vũ trụ."], ["早[はや]く平和[へいわ]な世界[せかい]になっ{てほしいものだ}。", "Thật mong thế giới sớm hoà bình."]]],
      ["～ばいいのに", "giá mà … thì tốt", "Vば＋いいのに", "Mong muốn, tiếc nuối hoặc trách nhẹ.", [["もっと早[はや]く言[い]え{ばいいのに}。", "Giá mà nói sớm hơn có phải hơn không."], ["雨[あめ]がやめ{ばいいのに}。", "Giá mà mưa tạnh đi."]]]
    ]
  },
  { id: "g24", no: 24, part: "Ⅲ", title: "～きり（状態）", titleVi: "Trạng thái",
    points: [
      ["～きり", "chỉ; sau khi … rồi không (thay đổi)", "Vた＋きり・N＋きり", "① Vたきり: sau đó không có gì tiếp diễn. ② Nきり: chỉ có.", [["彼[かれ]は朝[あさ]出[で]かけた{きり}、まだ帰[かえ]ってこない。", "Anh ấy ra ngoài từ sáng rồi vẫn chưa về."], ["二人[ふたり]{きり}で話[はな]したい。", "Tôi muốn nói chuyện riêng hai người."]]],
      ["～っぱなし", "để nguyên, cứ … suốt", "Vます＋っぱなし", "Thường mang ý xấu, bất cẩn.", [["電気[でんき]をつけ{っぱなし}で寝[ね]てしまった。", "Tôi để đèn bật nguyên rồi ngủ quên."], ["今日[きょう]は一日中[いちにちじゅう]立[た]ち{っぱなし}で疲[つか]れた。", "Hôm nay đứng suốt cả ngày nên mệt."]]],
      ["～まま", "giữ nguyên trạng thái", "Vた・Aい・Aな-な・Nの＋まま", "", [["靴[くつ]をはいた{まま}、部屋[へや]に入[はい]らないでください。", "Đừng đi nguyên giày vào phòng."], ["昔[むかし]の{まま}の町並[まちな]みが残[のこ]っている。", "Phố xá vẫn giữ nguyên như ngày xưa."]]],
      ["～ずくめ", "toàn là, toàn những", "N＋ずくめ", "Thường là chuyện tốt hoặc màu sắc.", [["今年[ことし]はいいこと{ずくめ}の一年[いちねん]だった。", "Năm nay toàn chuyện tốt."], ["黒[くろ]{ずくめ}の服装[ふくそう]の男[おとこ]が立[た]っていた。", "Một người đàn ông mặc toàn đồ đen đứng đó."]]],
      ["～だらけ", "đầy, toàn (ý xấu)", "N＋だらけ", "", [["子[こ]どもたちは泥[どろ]{だらけ}になって遊[あそ]んだ。", "Bọn trẻ chơi người dính đầy bùn."], ["この作文[さくぶん]は間違[まちが]い{だらけ}だ。", "Bài văn này toàn lỗi."]]],
      ["～まみれ", "dính đầy, bê bết (chất lỏng, bụi)", "N＋まみれ", "Thứ dính bám bao phủ bề mặt.", [["汗[あせ]{まみれ}になって働[はたら]いた。", "Tôi làm việc mồ hôi nhễ nhại."], ["彼[かれ]は油[あぶら]{まみれ}の手[て]で車[くるま]の下[した]から出[で]てきた。", "Anh ấy chui ra từ gầm xe với đôi tay bê bết dầu."]]]
    ]
  },
  { id: "g25", no: 25, part: "Ⅲ", title: "～あげく（結果・経過）", titleVi: "Kết cục, trình tự",
    points: [
      ["～あげく（に）", "cuối cùng thì (sau nhiều khó khăn, kết quả không tốt)", "Vた・Nの＋あげく（に）", "", [["さんざん迷[まよ]った{あげく}、何[なに]も買[か]わなかった。", "Phân vân mãi, cuối cùng chẳng mua gì."], ["長[なが]い議論[ぎろん]の{あげく}、計画[けいかく]は中止[ちゅうし]になった。", "Sau cuộc tranh luận dài, rốt cuộc kế hoạch bị huỷ."]], "≒ ～末（に）"],
      ["～末（に）", "sau khi … (rất lâu, vất vả) cuối cùng", "Vた・Nの＋末（に）", "Kết quả có thể tốt hoặc xấu.", [["よく考[かんが]えた{末[すえ]に}、留学[りゅうがく]することにした。", "Sau khi suy nghĩ kỹ, tôi quyết định đi du học."], ["苦労[くろう]の{末[すえ]}、やっと店[みせ]を開[ひら]くことができた。", "Sau bao vất vả, cuối cùng cũng mở được cửa hàng."]]],
      ["～たところ", "sau khi … thì (biết được)", "Vた＋ところ", "Kết quả tình cờ phát hiện sau hành động.", [["先生[せんせい]に相談[そうだん]し{たところ}、親切[しんせつ]に教[おし]えてくれた。", "Thử hỏi thầy thì thầy chỉ bảo tận tình."], ["店[みせ]に問[と]い合[あ]わせ{たところ}、もう売[う]り切[き]れだった。", "Hỏi cửa hàng thì đã bán hết rồi."]]],
      ["～上で", "sau khi …; trong việc …", "Vた・Nの＋上で／Vる＋上で", "① Làm A xong rồi mới B. ② (Vる上で) trong quá trình làm gì.", [["家族[かぞく]と相談[そうだん]した{上[うえ]で}、お返事[へんじ]します。", "Sau khi bàn với gia đình, tôi sẽ trả lời."], ["日本[にほん]で生活[せいかつ]する{上[うえ]で}、日本語[にほんご]は欠[か]かせない。", "Trong việc sống ở Nhật, tiếng Nhật là không thể thiếu."]]],
      ["～次第", "ngay sau khi …", "Vます・N＋次第", "Văn trang trọng; vế sau là ý chí, yêu cầu.", [["資料[しりょう]が届[とど]き{次第[しだい]}、ご連絡[れんらく]します。", "Ngay khi tài liệu đến, tôi sẽ liên lạc."], ["準備[じゅんび]ができ{次第[しだい]}、出発[しゅっぱつ]しましょう。", "Chuẩn bị xong là xuất phát ngay."]], "→ ～次第で（tuỳ vào）"]
    ]
  },
  { id: "g26", no: 26, part: "Ⅲ", title: "～にすぎない（その他の文末）", titleVi: "Các mẫu cuối câu",
    points: [
      ["～にすぎない", "chỉ là, không hơn", "普通形（Aな/N）＋にすぎない", "Đánh giá thấp, không đáng kể.", [["これは私[わたし]の個人的[こじんてき]な意見[いけん]{にすぎない}。", "Đây chỉ là ý kiến cá nhân của tôi."], ["彼[かれ]の話[はなし]は噂[うわさ]{にすぎない}。", "Câu chuyện của anh ta chỉ là tin đồn."]]],
      ["～にほかならない", "chính là, không gì khác ngoài", "N＋にほかならない", "Khẳng định mạnh nguyên nhân, bản chất.", [["成功[せいこう]したのは、努力[どりょく]の結果[けっか]{にほかならない}。", "Thành công chính là kết quả của nỗ lực."], ["この失敗[しっぱい]の原因[げんいん]は準備[じゅんび]不足[ぶそく]{にほかならない}。", "Nguyên nhân thất bại này không gì khác ngoài chuẩn bị chưa đủ."]]],
      ["～どころか", "đừng nói là …, trái lại", "普通形（Aな/N）＋どころか", "Phủ định vế trước và nêu thực tế trái ngược hoặc mức độ hơn.", [["雨[あめ]は止[や]む{どころか}、ますます強[つよ]くなった。", "Mưa không những không tạnh mà còn to hơn."], ["貯金[ちょきん]{どころか}、借金[しゃっきん]がある。", "Đừng nói là tiết kiệm, tôi còn đang nợ."]]],
      ["～どころではない", "không phải lúc để …", "Vる・N＋どころではない", "Hoàn cảnh không cho phép.", [["忙[いそが]しくて、旅行[りょこう]{どころではない}。", "Bận quá, không phải lúc mà đi du lịch."], ["明日[あした]は試験[しけん]なので、遊[あそ]ぶ{どころではない}。", "Mai thi nên chẳng phải lúc chơi bời."]]],
      ["～というものだ", "đúng là, chính là (nhận xét chung)", "普通形＋というものだ", "Nêu bản chất, lẽ thường của sự việc.", [["困[こま]っている人[ひと]を助[たす]けるのが友達[ともだち]{というものだ}。", "Giúp người đang gặp khó mới đúng là bạn bè."], ["一人[ひとり]で全部[ぜんぶ]やれというのは無理[むり]{というものだ}。", "Bắt làm hết một mình thì đúng là vô lý."]]],
      ["～ものがある", "có cái gì đó …, thật là …", "Vる・Aい・Aな-な＋ものがある", "Cảm nhận một nét đặc biệt của sự vật.", [["彼[かれ]の歌[うた]には人[ひと]の心[こころ]を動[うご]かす{ものがある}。", "Tiếng hát của anh ấy có sức lay động lòng người."], ["この景色[けしき]の美[うつく]しさには感動[かんどう]する{ものがある}。", "Vẻ đẹp của phong cảnh này thật khiến người ta xúc động."]]]
    ]
  }
];
