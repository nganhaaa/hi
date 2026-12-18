# CLAUDE.md — Language Lab (Tiếng Nhật + Tiếng Trung)

Web app học ngôn ngữ cho người Việt, gồm ba phần **hoàn toàn tách biệt**:

- **Tiếng Nhật** (`ja/`): lộ trình Kana (Hiragana Katakana Lab) → giáo trình **Minna no Nihongo I (みんなの日本語 初級I)**, 25 bài → từ vựng **N2 theo Mimikara Oboeru (耳から覚える 語彙トレーニング N2)**, 14 unit, 1160 từ → ngữ pháp **N2 theo Shinkanzen Master (新完全マスター文法 N2)**, 26 bài, 140 mẫu.
- **Tiếng Trung** (`zh/`): khoá học theo giáo trình **HSK Standard Course 1–2 (HSK标准教程)**. Lộ trình: Pinyin & thanh điệu → Bộ thủ → Bài học & từ vựng.

- **Tiếng Pháp** (`fr/`): phát âm và luyện đọc từ con số 0. Lộ trình: Bảng chữ cái & dấu → Ghép vần & quy tắc đọc → Luyện đọc.

Trang chủ `index.html` ở thư mục gốc cho chọn một trong ba. Toàn bộ giao diện, nội dung và thông báo đều bằng **tiếng Việt**.

---

## 1. Chạy dự án

Dự án là HTML/CSS/JS thuần: không build, không framework, không npm, không bundler.

```bash
python3 serve.py 8080          # server dev KHÔNG cache (khuyên dùng)
# mở http://localhost:8080/
```

- **Luôn dùng `serve.py`, đừng dùng `python3 -m http.server`.** Server mặc định không gửi header chống cache, nên trình duyệt giữ JS cũ và tính năng mới "không chạy". Lỗi này đã xảy ra thật: bấm HSK 2 vẫn ra HSK 1.
- Mọi link nội bộ đều trỏ thẳng tới file (`zh/index.html`, `../ja/index.html`), không trỏ tới thư mục. Nhờ vậy trang vẫn chạy khi mở thẳng file (`file://`).
- Link JS/CSS có hậu tố phiên bản `?v=YYYYMMDDx`, ví dụ `vocab.js?v=20261204d`. **Khi sửa file JS/CSS, hãy tăng phiên bản ở các trang HTML dùng file đó.**
- Font lấy từ Google Fonts: Be Vietnam Pro (chữ Latin/Việt), M PLUS Rounded 1c (kana), Noto Sans SC (chữ Hán). Phát âm dùng `speechSynthesis` của trình duyệt (`ja-JP` / `zh-CN`). Trên macOS có sẵn giọng đọc.

## 2. Cấu trúc thư mục

```
index.html            Trang chủ: 3 thẻ Tiếng Nhật / Tiếng Trung / Tiếng Pháp, hiện kỷ lục typing của Nhật, Trung
serve.py              Server dev không cache
tools/
  build-hanzi-parts.js  Tạo lại zh/hanzi-parts.js + kiểm tra pinyin bài khoá (xem §5.6)
  check-n2.js           Kiểm tra dữ liệu N2 so với mục lục sách (xem §4.3)
  check-zh-exercises.js Kiểm tra bài tập tiếng Trung: dạng câu, chữ ngoài từ vựng, từ chưa luyện, trùng câu mẫu, chữ chưa học (xem §5.8)
  check-mnn-exercises.js Kiểm tra bài tập Minna: dạng câu, phương án trùng, trùng câu ví dụ / bài khoá (xem §4.2)
  mimikara-n2-wordlist.txt  Mục lục 1160 từ Mimikara N2 (số | từ | cách đọc)
  n2-legacy-*.js        Dữ liệu N2 cũ (360 từ soạn theo trí nhớ), không trang nào nạp
ja/                   Khoá tiếng Nhật
  index.html          Tổng quan: 4 bước + danh sách 25 bài Minna + 14 unit từ vựng N2 + 26 bài ngữ pháp N2
  kana.html  styles.css  app.js   Phần 1: Hiragana Katakana Lab (trang cũ, CSS riêng)
  lessons.html lessons.js         Phần 2: Bài học Minna no Nihongo I
  common.js           Kana ↔ romaji, furigana, kiểm tra đáp án, chia động từ/tính từ, phát âm ja-JP
  mnn-data.js         25 bài: từ vựng, ngữ pháp, mẫu câu
  mnn-texts.js        Bài khoá (hội thoại tự soạn)
  mnn-exercises.js    Bài tập từng bài (tự soạn theo dạng bài tập trong sách)
  mnn-jlpt.js         Bài tập thêm theo dạng đề JLPT N5/N4, nối vào MNN_EXERCISES
  n2.html n2.js                   Phần 3: Từ vựng N2 (Mimikara Oboeru)
  n2-data.js          Mục lục 14 unit N2 (N2_UNITS) + N2_WORDS = {}
  n2-u01.js … n2-u14.js  Từ của từng unit: nghĩa, Hán Việt, cụm hay dùng, câu ví dụ, từ liên quan
  n2-exercises.js     Bài tập N2 (điền từ / gần nghĩa / cách dùng)
  n2g.html n2g.js                 Phần 4: Ngữ pháp N2 (Shinkanzen Master)
  n2g-data.js         26 bài ngữ pháp N2: mẫu, nghĩa, cách nối, ghi chú, câu ví dụ
  n2g-exercises.js    Bài tập ngữ pháp N2 (chọn mẫu / sắp xếp câu ★)
  course.css          CSS cho index/lessons/n2/n2g (sao từ zh/styles.css, đổi màu cam + font Noto Sans JP, thêm phần riêng ở cuối)
zh/                   Khoá tiếng Trung (nhiều trang, dùng chung CSS + JS)
  index.html          Tổng quan: 3 bước + danh sách bài theo giáo trình (tab HSK 1 / HSK 2)
  pinyin.html  pinyin.js          Phần 1: Pinyin & thanh điệu
  radicals.html radicals.js       Phần 2: Bộ thủ (214 bộ Khang Hy)
  vocab.html   vocab.js           Phần 3: Bài học & từ vựng (trang lớn nhất)
  common.js           Code dùng chung: pinyin, phát âm, helper, ALL_WORDS/ALL_CHARS
  data.js             Dữ liệu giáo trình: bài, từ, ngữ pháp, mẫu câu, dữ liệu bảng pinyin
  texts.js            Bài khoá (hội thoại) cho từng bài
  exercises.js        Bài tập từng bài, luyện đủ từ và ngữ pháp của bài (HSK_EXERCISES)
  radicals-data.js    Bộ thủ: 47 bộ thường gặp (chi tiết) + 214 bộ Khang Hy
  hanzi-parts.js      Dữ liệu tách chữ (IDS) cho mọi chữ trong từ vựng (do script sinh ra)
  styles.css          CSS chung cho mọi trang zh/
fr/                   Khoá tiếng Pháp (xem §5b)
  index.html          Tổng quan: 3 bước + gợi ý cách học
  alphabet.html alphabet.js       Phần 1: Bảng chữ cái & dấu
  phonics.html  phonics.js        Phần 2: Ghép vần & quy tắc đọc
  reading.html  reading.js        Phần 3: Luyện đọc (từ, câu)
  common.js           Phát âm fr-FR, so đáp án có dấu (checkFrench), bàn phím dấu, helper, bindTabs, renderOptions
  data.js             Chữ cái, dấu, bảng âm, chữ → cách đọc, ghép vần, chữ câm, cặp âm dễ nhầm, nối âm
  words.js            Từ (theo chủ đề) và câu, có IPA và nghĩa
  styles.css          Sao từ zh/styles.css (màu xanh #2b5cc8, bỏ Noto Sans SC), phần riêng ở cuối
```

Trang chủ, `ja/`, `zh/` và `fr/` dùng CSS riêng (`ja/kana.html` dùng `ja/styles.css`, các trang khoá học Nhật dùng `ja/course.css`). Nút chuyển ngôn ngữ (`.langSwitch`) có ở đầu mọi trang; thêm ngôn ngữ mới thì thêm link vào `.langSwitch` của mọi trang.

## 3. Quy ước code chung

- JS là **classic script**, không dùng module. Các file chia sẻ biến qua global scope (`const`/`function` cấp cao nhất). **Thứ tự `<script>` rất quan trọng**, xem §5.1.
- Không dùng thư viện. Tạo DOM bằng `document.createElement`/`replaceChildren`, không dùng `innerHTML` với dữ liệu.
- Mỗi trang có object `refs` (tham chiếu DOM) và object state riêng, cùng các hàm `render*`, `next*Question`, `bind*`, `init()`.
- Code được chia mục bằng comment `// ---------- Tên mục ----------`.
- CSS dùng biến trong `:root`: `--accent`, `--accent-soft`, `--ink`, `--muted`, `--line`, `--ok`, `--bad`, `--control-h: 44px`. Bố cục dùng grid/flex, có breakpoint `@media (max-width: 900px)`.
- `ja/` có màu nhấn cam `#e95f3a`, `zh/` có màu nhấn đỏ `#c8372d`, `fr/` có màu nhấn xanh `#2b5cc8`.
- `localStorage` luôn bọc trong `try/catch`, và trang vẫn phải chạy khi không có storage. Các khoá đang dùng:
  - `kanaTypingBest`: kỷ lục WPM tiếng Nhật.
  - `hanziTypingBest`: kỷ lục WPM tiếng Trung.
  - `hanziJudgeTextHidden`: `"1"` khi đã tắt ô "Chữ bài đúng / sai" ở tab Bài tập của `zh/vocab.html`.
  - `hanziVocabLast`: `{ course, lessonByCourse: { hsk1: id, hsk2: id } }`, tức giáo trình và bài đang học.
  - `mnnLast`: `{ lesson }`, bài Minna đang học (`m1`…`m25` hoặc `"all"`).
  - `n2Last`: `{ unit }`, unit N2 đang học (`n2-1`…`n2-14` hoặc `"all"`).
  - `n2gLast`: `{ lesson }`, bài ngữ pháp N2 đang học (`g1`…`g26` hoặc `"all"`).
  - `frVoiceName`: tên giọng đọc tiếng Pháp người dùng chọn ở ô "Giọng đọc".
  - `frReadingLast`: `{ theme }`, chủ đề đang chọn ở `fr/reading.html` (`"all"` hoặc chỉ số nhóm).
  - `mnnSidebarHidden` / `n2SidebarHidden` / `n2gSidebarHidden` / `hanziSidebarHidden`: `"1"` khi khung Tuỳ chọn ở `ja/lessons.html` / `ja/n2.html` / `ja/n2g.html` / `zh/vocab.html` đang thu gọn (nút Thu gọn / Mở).
- Tab dùng `.tab[data-tab=X]` và `#tab-X.tabBody`. Streak dùng badge `.streak` + `bumpStreak()`, có hiệu ứng `.bump`.
- Khi bản sửa có thể thấy được trên giao diện, hãy kiểm tra bằng Chrome headless (§7) trước khi báo xong.

## 4. Tiếng Nhật (`ja/`)

### 4.1 Kana Lab (`ja/kana.html`)

Một trang, toàn bộ logic nằm trong `ja/app.js`. (Trước đây là `ja/index.html`; giờ `index.html` là trang tổng quan.) `app.js` **không** dùng `ja/common.js`. Hai file có bảng romaji/`tokenizeKana` riêng, cố ý để không đụng vào app kana đã ổn định.

- **Bộ lọc** (sidebar): Hiragana/Katakana; phạm vi theo bảng, theo hàng hoặc chọn lẻ; các tuỳ chọn dakuten, handakuten, っ, chữ nhỏ (ゃゅょ).
- **Câu hỏi về từ** chỉ dùng từ mà *mọi* chữ đều nằm trong pool đã lọc (`buildWordPool`, cho phép ー).
- **Danh sách từ:** `WORD_LIST` gồm khoảng 400 từ (hơn 300 từ hiragana, chia theo chủ đề: con vật, đồ ăn, cơ thể, thiên nhiên, thời gian, gia đình, nơi chốn, đồ vật, động từ, tính từ, câu chào, vị trí), mỗi dòng `kana|nghĩa`. Nhiều từ có っ, trường âm và ゃゅょ, cùng từ katakana có ー và các tổ hợp ティ/ファ/チェ. `wordInfo` tự suy ra hệ chữ và các cờ (`hasDakuten`, `hasSmall`, `hasSokuon`…). Romaji được tạo tự động bằng `tokenizeKana`, hàm này nhận cả katakana, ー (lặp nguyên âm hoặc `-`) và `EXT_COMBOS`. Tab Nhập romaji chấp nhận mọi cách gõ hợp lệ, kể cả có dấu ngang (`kōhī`). Từ hiragana cũng được thêm vào danh sách Typing.
- **Tab:**
  - **Nhập romaji:** có streak, không lặp lại chữ vừa hỏi. Đã bấm "Ra đáp án" thì câu đó không được cộng streak. Trả lời đúng một **từ** thì dừng 2 giây (`INPUT_PAUSE_MS`): tô xanh, hiện romaji + nghĩa và đọc từ bằng TTS, rồi mới sang câu mới. Bấm Enter trong lúc dừng thì sang ngay. Chữ lẻ thì sang câu mới ngay, không dừng.
  - **Chọn chữ:** đáp án nhiễu không được trùng romaji hay trùng kana.
  - **Flashcard:** lật sang mặt sau thì đọc chữ/từ bằng TTS `ja-JP`.
  - **Bảng chữ cái:** có phát âm `ja-JP`. Cuối bảng có mục Âm ngắt (っ) và Trường âm (`CHART_EXTRAS`): quy tắc, từ ví dụ (hiragana/katakana theo nút chọn hệ chữ) và cặp từ dễ nhầm.
  - **Typing 1 phút:** gõ romaji, tính WPM.
  - **Tập viết:** canvas, có chế độ viết đè / tự viết, có chấm điểm.
- **Romaji:**
  - `sanitizeRomaji` chuẩn hoá NFKC, chữ thường, bỏ khoảng trắng, đưa các loại gạch ngang về `-`.
  - Chấp nhận cả Hepburn lẫn wapuro (`fu/hu`, `wo/o`, `xtu/ltu`…).
  - `tokenizeKana` + `matchRomaji(tokens, input, prefix)` lo phần っ (gấp đôi phụ âm) và ん. Tham số `prefix` dùng để tô đỏ ô nhập ngay khi gõ sai.
- **Chấm chữ viết tay** (mục `// ---------- Handwriting grading ----------`):
  - Chuẩn hoá nét viết của người dùng và glyph mẫu (font M PLUS Rounded 1c) về lưới 64×64. Cách chuẩn hoá: theo bounding box, có giữ tỉ lệ thích ứng (`normaliseBox`).
  - Làm mảnh nét về bộ xương (Zhang–Suen), rồi tính khoảng cách chamfer 3-4 hai chiều, có cắt ngưỡng `cap`.
  - Xếp hạng chữ người dùng viết với *mọi* kana cùng bảng chữ.
  - **Bắt buộc đúng số nét.** Bảng `STROKES` có liệt kê các biến thể số nét: き 3, さ 2, そ 2, り 1, ふ 3, ネ 3.
  - Ngưỡng `GRADE = { good: 1.5, pass: 3.8, bad: 6, tieMargin: 1.1, strokePenalty: 0.35, cap: 7 }`. **Người dùng đã tinh chỉnh nhiều lần** và chốt độ khó như bản đầu tiên. Đừng đổi khi chưa được yêu cầu.
  - Đã bỏ gợi ý "trông giống chữ …" theo yêu cầu người dùng.
  - Hướng chấm theo nét bằng dữ liệu KanjiVG đã thử rồi **gỡ bỏ**: chấm quá khắt khe và mẫu xấu hơn.
  - `showWriteChar` tắt transition trước khi đổi chữ. Nếu không, ở chế độ "Tự viết" chữ mẫu sẽ loé lên một thoáng khi sang chữ mới.
  - Ô chọn chữ chỉ hiện romaji, không hiện kana, để khỏi lộ đáp án.

### 4.2 Minna no Nihongo I (`lessons.html`, `lessons.js`)

- **Thứ tự script:** `mnn-data.js` → `mnn-texts.js` → `mnn-exercises.js` → `mnn-jlpt.js` → `common.js` → `lessons.js`. Trang `index.html` chỉ nạp `mnn-data.js`, `mnn-exercises.js` và `mnn-jlpt.js`.
- **Dữ liệu bài (`mnn-data.js`):** `MNN_LESSONS` (bài 1–9 trong mảng, bài 10–25 thêm bằng `MNN_LESSONS.push`). Mỗi bài có dạng `{ id: "m1", no, title, titleVi, grammar, words }`, trong đó `grammar = [[điểm ngữ pháp, [[câu ví dụ có furigana, nghĩa], …]], …]`. Tab Bài học hiện từng điểm ngữ pháp, câu ví dụ nằm ngay bên dưới (người dùng yêu cầu bố cục này). Mỗi điểm cần ít nhất một ví dụ.
  - Từ: `[kana, kanji ("" nếu không có), nghĩa, Hán Việt, loại]`, với loại = `"1" | "2" | "3"` (nhóm động từ, động từ ghi ở thể ます), `"i"`, `"na"` (tính từ) hoặc để trống.
  - **Loại từ phải đúng**, vì engine chia động từ dựa vào nó. Ví dụ: おきます (起) nhóm 2, かります nhóm 2, かえります nhóm 1, động từ có 来ます thuộc nhóm 3.
  - Kana của động từ không có dấu cách (`もっていきます`), vì `conjugate` thay đuôi theo ký tự cuối.
- **Furigana:** câu viết dạng `私[わたし]は 学生[がくせい]です`. `RUBY_RE` bắt một cụm chữ Hán đứng trước `[đọc]`. Nếu cụm bắt đầu bằng số thì số được tính vào cụm: `1,800円[せんはっぴゃくえん]`, `2[ふた]つ目[め]`. Vì vậy cách đọc phải bao luôn phần số. Các hàm: `rubyNodes`, `jaSpan`, `plainText` (bỏ cách đọc, dùng cho TTS), `readingText`.
- **Romaji của câu:** `sentenceRomaji(text)` dựng romaji từ câu có furigana. Các quy tắc:
  - は/へ/を viết ngoài ngoặc, đứng cuối từ, được đọc là wa/e/o. Cách đọc trong ngoặc luôn giữ nguyên.
  - Tách thành từ riêng: trợ từ đứng sau chữ Hán/katakana, ～さん → `-san`, です và các đuôi か/よ/ね/から/が sau です・ます.
  - Đây là heuristic: tên riêng không viết hoa và một số chỗ vẫn dính liền.
  
  Ô "Romaji" trên thanh tab Bài học và ô "Romaji (từ và câu)" ở khung Tuỳ chọn dùng chung `state.romaji` và được đồng bộ với nhau. Tắt thì thêm class `hideRomaji` vào `#listBody`.
- **Bài khoá (`mnn-texts.js`):** `MNN_TEXTS[id] = [[tiêu đề, [[người nói, câu, nghĩa], …]], …]`. Người nói đầu tiên đứng bên trái. Nhân vật do app tự đặt (ナム, リン, 田中, 佐藤先生…), **không dùng nhân vật hay hội thoại của sách**.
- **Bài tập (`mnn-exercises.js` + `mnn-jlpt.js`):** mỗi bài khoảng 23–24 câu, cả giáo trình 588 câu (288 câu dạng sách + 300 câu dạng đề JLPT, 12 câu/bài gồm 2 câu tình huống). `mnn-jlpt.js` nối mảng của mình vào `MNN_EXERCISES[id]`. Tab Bài tập xếp theo thứ tự đề JLPT: k → h → c → s → o → l → x. Phương án đầu tiên là đáp án đúng, khi hiển thị sẽ được xáo trộn.
  - `["k", câu có {chữ Hán}, [cách đọc đúng, sai…], nghĩa]`: 漢字読み. Phần trong `{}` không ghi furigana.
  - `["h", câu có {kana}, [chữ Hán đúng, sai…], nghĩa]`: 表記. Phương án sai là chữ trông giống hoặc từ khác âm.
  - `["s", câu có {phần gạch chân}, [câu gần nghĩa nhất, sai…], nghĩa]`: 言い換え.
  - `["c", câu có （　）, [đúng, sai…], nghĩa]`: điền chỗ trống / chọn đáp án.
  - `["o", [các cụm theo đúng thứ tự], nghĩa]`: sắp xếp câu. Chỉ dùng câu có **một** thứ tự đúng duy nhất.
  - `["l", câu đọc bằng TTS, [câu trả lời đúng, sai…], nghĩa]`: nghe rồi chọn câu trả lời.
  - `["x", tình huống tiếng Việt, [câu nói đúng, sai…], giải thích]`: 発話表現, bạn sẽ nói gì? 2 câu mỗi bài, nằm trong `mnn-jlpt.js`, hiện ở mục cuối.
  - **Không dùng lại câu ví dụ ngữ pháp hay câu bài khoá**; đặt ngữ cảnh mới nhưng vẫn luyện đúng từ / mẫu đó. Sửa xong chạy `node tools/check-mnn-exercises.js` (báo lỗi khi câu bài tập trùng / chứa câu mẫu từ 8 ký tự, hoặc nằm trong câu mẫu từ 10 ký tự; câu chào cố định ngắn được bỏ qua).
  - Chỉ cộng điểm khi đúng ngay lần đầu. Phương án sai không được trùng nhau và không được cũng đúng.
- **`common.js`:**
  - `tokenizeKana` nhận cả katakana, ー (lặp nguyên âm hoặc gõ `-`), ティ/フォ…, っ, ん.
  - `answerMatches(target, input)` chấp nhận romaji, kana hoặc kanji. `answerPrefix` dùng để tô đỏ ô nhập khi gõ sai.
  - `ROMAJI_OVERRIDES` xử lý こんにちは/こんばんは.
  - `conjugate(word, formId)` trả về `{ answers: [{kana, kanji}], rule }`. Danh sách dạng nằm trong `FORMS`, mỗi dạng có `from` = bài bắt đầu học dạng đó. Các trường hợp đặc biệt: いきます → いって, あります → ない, いい → よ…, 来ます → こない/くる.
- **Các tab:**
  - **Bài học:** bài khoá, ngữ pháp & mẫu câu, từ vựng.
  - **Bài tập.**
  - **Nhập từ:** nghĩa → từ, kanji → cách đọc, kana → romaji, nghe → gõ.
  - **Trắc nghiệm:** đáp án nhiễu ưu tiên cùng loại từ.
  - **Flashcard.**
  - **Chia động từ:** dùng động từ và tính từ từ bài 1 đến bài đang chọn. Mặc định chọn các dạng được học ở chính bài đó. `NO_TAI` loại những động từ không đi với ～たい.
- **Phạm vi luyện từ:** bài đang chọn, từ bài 1 đến bài đang chọn, hoặc tick nhiều bài. URL: `lessons.html?lesson=m3&tab=drill`.

### 4.3 Từ vựng N2 · Mimikara Oboeru (`n2.html`, `n2.js`)

- **Thứ tự script:** `n2-data.js` → `n2-u01.js` … (từng file unit đã soạn) → `n2-exercises.js` → `common.js` → `n2.js`. `index.html` cũng nạp `n2-data.js`, các file unit và `n2-exercises.js`. Trang này không nạp dữ liệu Minna; `common.js` vẫn chạy được vì `ALL_LESSONS` chỉ dựng khi có `MNN_LESSONS`. `n2.js` dùng các helper của `common.js` (romaji, `answerMatches`, furigana, `speak`) và có dữ liệu riêng: `UNITS`, `WORDS`, `N2_TYPE_NAMES`.
- **Theo đúng sách:** 14 unit, 1160 từ, số thứ tự 001–1160. Mục lục từ (số | từ | cách đọc) nằm ở `tools/mimikara-n2-wordlist.txt`, lấy từ các danh sách tổng hợp trên mạng (tiengnhatvui, learnjp), không phải từ sách. Tên unit (名詞 A…) và ranh giới unit là suy ra theo từ loại, cần xác nhận lại với sách.
- **Đã soạn đủ 14 unit, 1160 từ, 156 câu bài tập** (khoảng 11–13 câu mỗi unit). Code vẫn hỗ trợ unit chưa có file: unit đó sẽ hiện "đang soạn" và bị khoá trong ô chọn.
- Mục nhiều dạng chữ như 割に・割と・割合 hay にこにこ・にっこり: ô kana ghi một cách đọc chính (`わりに`), ô kanji ghi đủ các dạng. Script kiểm tra chấp nhận khi kana khớp một trong các cách đọc ghi trong mục lục.
- **Dữ liệu:**
  - `n2-data.js` chứa mục lục `N2_UNITS = [{ id: "n2-1", no, from, to, title, titleVi }]` và `N2_WORDS = {}`.
  - Mỗi unit có một file `n2-uXX.js` với `N2_WORDS["n2-X"] = [...]`, đủ số từ và đúng thứ tự sách. Số thứ tự của từ là `from + vị trí`.
  - Khi thêm unit: tạo file, thêm `<script>` vào `n2.html` và `index.html`, thêm bài tập vào `n2-exercises.js`, rồi chạy **`node tools/check-n2.js`** (kiểm tra số từ, thứ tự và cách đọc so với mục lục, furigana, `{}`, bài tập).
  - Dữ liệu cũ (360 từ soạn theo trí nhớ) lưu ở `tools/n2-legacy-data.js` và `tools/n2-legacy-exercises.js`. Không trang nào nạp hai file này. Khi soạn unit mới, lấy lại nội dung của từ nào có trong đó.
  - Từ: `[kana, kanji, nghĩa, Hán Việt, loại, [cụm hay dùng], câu ví dụ, nghĩa câu ví dụ, từ liên quan?]`.
  - Loại: `""` danh từ, `"s"` danh từ + する, `"1" | "2" | "3"` động từ (**thể từ điển**, khác Minna), `"i"`, `"na"`, `"adv"` phó từ.
  - **Từ nhiều nghĩa:** ô nghĩa là mảng `[[nghĩa, [cụm hay dùng], [[câu ví dụ, nghĩa], …]], …]`. Khi đó ô cụm từ để `[]` và hai ô câu ví dụ để `""`. Thẻ từ hiện từng nghĩa ①②③, mỗi nghĩa có cụm từ và câu ví dụ riêng. Trong code, `w.senses` giữ từng nghĩa. Các trường `w.meaning` ("① … ② …"), `w.colls` và `w.exs` là bản gộp, dùng cho trắc nghiệm, flashcard và tab Nhập từ. Mỗi nghĩa phải có ít nhất một câu ví dụ, và cụm từ phải đặt đúng nghĩa của nó.
  - Nhiều câu ví dụ: đặt `[[câu, nghĩa], …]` vào ô câu ví dụ và `""` vào ô nghĩa. Trong code, mọi từ đều có `w.exs = [[câu, nghĩa], …]`.
  - **Câu ví dụ:** khi người dùng đưa nội dung sách (họ có sách), dùng **nguyên câu ví dụ của sách** và chỉnh 連 / 合 / 類 (cụm, từ ghép, gần nghĩa) theo sách. Người dùng đã yêu cầu như vậy. Từ chưa đối chiếu thì giữ câu tự soạn. Hiện đã đối chiếu: 001 人生.
  - Câu ví dụ đánh dấu từ đang học bằng `{…}`, ví dụ `平均[へいきん]{寿命[じゅみょう]}は…`. Thẻ từ tô đậm phần này; chế độ "Câu ví dụ có chỗ trống" của tab Nhập từ che phần này đi. Mỗi câu ví dụ phải có đúng một cặp `{}`.
  - Furigana: chữ Hán N2 thì luôn ghi cách đọc, chữ quá cơ bản có thể bỏ. Chú ý `RUBY_RE` gom **cả cụm chữ Hán liền nhau**. Nếu viết `親戚付[づ]き合い` thì cả cụm `親戚付` sẽ nhận cách đọc `づ`, nên phải viết `親戚付[しんせきづ]き合[あ]い`. Cách đọc cũng không được đặt sau kana (`受け取り[と]` sẽ hiện sai).
  - Từ liên quan: `≒` gần nghĩa, `⇔` trái nghĩa, `→` liên quan.
- **Bài tập (`n2-exercises.js`):** `N2_EXERCISES[unitId]`, mỗi unit khoảng 12–13 câu, theo ba dạng câu hỏi từ vựng của JLPT. Phương án đầu tiên là đáp án đúng.
  - `["c", câu có （　）, [đúng, sai…], nghĩa]`: điền từ (文脈規定).
  - `["s", câu có {phần gạch chân}, [gần nghĩa nhất, sai…], nghĩa]`: chọn từ gần nghĩa (言い換え).
  - `["u", từ, [câu dùng đúng, câu dùng sai…], nghĩa câu đúng]`: chọn cách dùng đúng (用法).
  - Phương án sai phải sai **rõ ràng** về nghĩa hoặc ngữ pháp, không được là cách nói tự nhiên có thể chấp nhận.
- **Các tab:**
  - **Từ vựng:** thẻ từ gồm số thứ tự, từ, kana, loại, nghĩa, Hán Việt, cụm hay dùng, câu ví dụ, từ liên quan. Bấm vào để nghe; từ đơn đọc bằng kana để TTS không đọc sai chữ Hán.
  - **Bài tập.**
  - **Nhập từ:** nghĩa → từ, câu ví dụ có chỗ trống → gõ từ ở dạng gốc, chữ Hán → cách đọc, nghe → gõ.
  - **Trắc nghiệm.**
  - **Flashcard:** mặt sau có cụm hay dùng và câu ví dụ.
- **Hiển thị:** furigana, nghĩa, Hán Việt, cụm từ, câu ví dụ, romaji. Mỗi tuỳ chọn là một class trên `<body>` (`noFurigana`, `hideMeaning`, `hideHv`, `hideColl`, `hideEx`, `hideRomaji`), nên bật/tắt không phải render lại. Romaji mặc định tắt.
- URL: `n2.html?unit=n2-3&tab=drill`. Phạm vi luyện: unit đang chọn, từ unit 1 đến unit đang chọn, hoặc tick nhiều unit.

### 4.4 Ngữ pháp N2 · Shinkanzen Master (`n2g.html`, `n2g.js`)

- **Thứ tự script:** `n2g-data.js` → `n2g-exercises.js` → `common.js` → `n2g.js`. `index.html` cũng nạp `n2g-data.js` và `n2g-exercises.js`. `common.js` đã khai báo global `lessonById` nên `n2g.js` dùng tên `gLessonById`. Khi thêm global mới, tránh trùng tên với `common.js`.
- **Nguồn:** cấu trúc phần 1 (文の文法1) của sách gồm Ⅰ bài 1–10, Ⅱ bài 11–21, Ⅲ bài 22–26. Số mẫu mỗi bài lấy theo trang của nhà xuất bản (3A Network); trang đó không liệt kê bài 21, nên bài 21 được thêm theo trí nhớ. Tên mẫu của **bài 1–2 đã đối chiếu**. Các bài khác **dựng theo trí nhớ**, khớp số mẫu nhưng có thể khác nội dung sách. Chưa làm phần 2 (文の組み立て) và phần 3 (文章の文法). Khi người dùng gửi mục lục sách thì sửa theo sách.
- **Dữ liệu (`n2g-data.js`):** `N2G_LESSONS = [{ id: "g1", no, part: "Ⅰ"|"Ⅱ"|"Ⅲ", title, titleVi, points }]`.
  - Mẫu: `[mẫu, nghĩa, cách nối (接続), ghi chú, [[câu ví dụ, nghĩa], …], dễ nhầm?]`. Mỗi mẫu có 2 câu ví dụ. Mỗi câu ví dụ có **đúng một** cặp `{…}` bao phần ngữ pháp; chế độ trắc nghiệm "câu ví dụ có chỗ trống" che phần này đi.
  - Mẫu được đánh số liên tục 1…140 qua cả sách.
- **Bài tập (`n2g-exercises.js`):** `N2G_EXERCISES[lessonId]`, mỗi bài 4 câu chọn + 2 câu sắp xếp.
  - `["c", câu có （　）, [đúng, sai…], nghĩa]`: 文法形式の判断.
  - `["o", phần đầu câu, [4 cụm đúng thứ tự], phần cuối câu, nghĩa]`: 文の組み立て. Ô thứ 3 có dấu ★ như đề thi. Chỉ dùng câu có **một** thứ tự đúng duy nhất.
  - Phương án sai phải sai rõ ràng (sai ngữ pháp hoặc sai nghĩa), không được là cách nói tự nhiên có thể chấp nhận.
- **Các tab:** Ngữ pháp (thẻ mẫu), Bài tập, Trắc nghiệm (câu ví dụ có chỗ trống → mẫu, mẫu → nghĩa, nghĩa → mẫu), Flashcard. Hiển thị: furigana, nghĩa, cách nối, câu ví dụ (class `noFurigana`, `hideMeaning`, `hideConn`, `hideEx` trên `<body>`).
- URL: `n2g.html?lesson=g3&tab=drill`. Phạm vi luyện: bài đang chọn hoặc từ bài 1 đến bài đang chọn.

## 5. Khoá tiếng Trung (`zh/`)

### 5.1 Thứ tự nạp script

| Trang | Thứ tự `<script>` |
|---|---|
| `index.html` | `data.js`, `radicals-data.js`, script inline |
| `pinyin.html` | `data.js` → `common.js` → `pinyin.js` |
| `radicals.html` | `data.js` → `common.js` → `radicals-data.js` → `radicals.js` |
| `vocab.html` | `data.js` → `texts.js` → `exercises.js` → `radicals-data.js` → `hanzi-parts.js` → `common.js` → `vocab.js` |

`common.js` cần `COURSES` (trong `data.js`) và có thể đọc thêm `LESSON_TEXTS` nếu đã nạp.

### 5.2 Dữ liệu (`data.js`)

- `HSK_LESSONS` (HSK 1) và `HSK2_LESSONS` (HSK 2). Cấu trúc một bài:
  ```js
  { id: "l3" | "h2-3", no: 3, title: "你叫什么名字？", titleVi: "...",
    grammar: ["..."], sentences: [[zh, pinyin, vi]],
    words: [[hanzi, "pinyin tách âm tiết bằng dấu cách", nghĩa, Hán Việt, [cách đọc thay thế]]] }
  ```
  - Pinyin của từ **tách từng âm tiết bằng dấu cách** (`"péng you"`), dùng dấu thanh và ghi thanh nhẹ không dấu.
  - Số âm tiết phải bằng số chữ. Ngoại lệ duy nhất là âm cuốn lưỡi 儿 (`"nǎr"`, `"yì diǎnr"`).
  - Từ có biến điệu 不/一 thì ghi theo cách in trong sách (`bú kè qi`), còn cách đọc gốc đưa vào mảng cách đọc thay thế.
- Id của HSK 1 là `l1`…`l15`, cộng thêm `num` (bài bổ sung số đếm 0–10, `no: 0`). Id của HSK 2 là `h2-1`…`h2-15`.
- **HSK 2 không lặp lại từ đã có ở HSK 1.** Hiện có 177 + 144 = 321 từ, không trùng.
- `HSK1_NOTES` chứa ngữ pháp và mẫu câu của HSK 1, được gộp vào bài khi tạo `COURSES`.
- `COURSES = [{ id: "hsk1", short, name, zh, lessons }, { id: "hsk2", ... }]`. **Muốn thêm giáo trình** (ví dụ HSK 3): tạo `HSK3_LESSONS`, thêm một phần tử vào `COURSES`, đặt id bài không trùng (ví dụ `h3-1`). Mọi trang tự nhận giáo trình mới.
- Dữ liệu bảng pinyin cũng nằm ở đây: `PINYIN_TONES` (có mảng cao độ `contour` để vẽ SVG), `PINYIN_INITIALS`, `PINYIN_FINALS`, `PINYIN_WHOLE`, `PINYIN_PAIRS` (các cặp âm dễ nhầm). Mỗi ô có chữ ví dụ để phát âm, vì TTS đọc pinyin Latin rất tệ.

### 5.3 `common.js`

- Dữ liệu dựng sẵn:
  - `ALL_LESSONS`: bài kèm `course` và `texts`.
  - `lessonById`, `courseById`.
  - `ALL_WORDS`: từ, có `{ id, lesson, course, hanzi, pinyin, display, alts, meaning, hv, chars }`.
  - `ALL_CHARS`: mỗi chữ Hán một mục, kèm âm tiết đọc trong từ chứa nó, do `charEntries` tạo. Từ một chữ được ưu tiên, nên 好 là "hǎo – tốt" chứ không lấy từ 你好. Từ có số âm tiết khớp số chữ được ưu tiên hơn từ có 儿.
- Hàm pinyin:
  - `parsePinyin(text)` trả về `{ letters, tones }`. Hàm này nhận cả dấu thanh lẫn số thanh, `v`/`u:` → `ü`, và bỏ qua thanh nhẹ (5/0).
  - `checkPinyin(word, input, strictTone)` trả về `"ok" | "tone" | "bad"`. `"tone"` nghĩa là đúng chữ cái nhưng sai thanh.
  - `markSyllable`, `numbersToMarks` (đổi `ni3` → `nǐ`, dùng cho bản xem trước khi gõ).
  - `joinPinyin` (nối âm tiết, thêm `'` trước âm tiết bắt đầu bằng a/o/e), `stripTones`, `syllableTone`.
- Phát âm: `speak(text, el)` đọc bằng giọng `zh-CN` ở tốc độ 0.8, gắn class `.playing` vào phần tử khi đang đọc. Biến `zhVoice`, `canSpeak`.
- Helper: `pickRandom`, `shuffle`, `pickFresh(list, last)` (không lặp lại mục vừa hỏi), `setFeedback`, `hanziSpan`, `bumpStreak`.

### 5.4 Trang Pinyin (`pinyin.js`)

- **Các tab:**
  - **Thanh điệu:** thẻ cho từng thanh, có SVG cao độ.
  - **Bảng âm.**
  - **Quy tắc:** HTML tĩnh: đặt dấu, viết y/w, chữ ü, viết tắt iu/ui/un, biến điệu thanh 3 và 不/一, âm cuốn lưỡi, thanh nhẹ.
  - **Nghe thanh:** 1 âm tiết hoặc từ 2 âm tiết. Phím 1–5 để chọn, Space nghe lại, Enter kiểm tra.
  - **Phân biệt âm.**
  - **Nghe & gõ.**
- `SINGLE_SYLLABLES` loại các chữ trong `AMBIGUOUS` (chữ đa âm hoặc trợ từ như 的, 了, 和, 得, 过…). Lý do: TTS đọc chữ đứng một mình có thể sai thanh. Thêm chữ đa âm mới thì bổ sung vào tập này.

### 5.5 Trang Bộ thủ (`radicals.js`, `radicals-data.js`)

- `COMMON_RADICALS`: 47 bộ thường gặp, có `id`, `forms` (dạng hay gặp trong chữ đứng đầu), `py`, `hv`, `name`, `mean`, `strokes`, `quiz`, `examples: [[chữ, pinyin, nghĩa]]`.
- `KANGXI`: đủ 214 bộ, mỗi bộ có dạng `[số, "dạng biến_thể", pinyin, Hán Việt, nghĩa, số nét, "chữ pinyin nghĩa; …"]`.
- `RADICALS` là danh sách gộp theo thứ tự Khang Hy. Bộ nào có trong danh sách thường gặp thì giữ ghi chú chi tiết và được gắn `common: true`. Riêng 阝 được gộp vào bộ 170 (阜), còn bộ 163 (邑) để riêng.
- `RADICAL_QUIZ_CHARS` (`chữ → [các bộ có trong chữ]`, bộ tra từ điển đứng đầu) dùng cho bài "Tìm bộ thủ". Đáp án nhiễu là bộ `quiz: true` **không** xuất hiện trong chữ. Khi thêm chữ, phải liệt kê **đủ** các bộ quiz nhìn thấy được trong chữ, nếu không có thể sinh ra hai đáp án đúng.
- Tab Danh sách có tìm kiếm không dấu (`fold`), lọc theo số nét, lọc "chỉ bộ thường gặp". Trắc nghiệm nghĩa và Flashcard có chọn phạm vi: thường gặp hoặc đủ 214 bộ.

### 5.6 Trang Bài học & từ vựng (`vocab.js`)

- **Thanh học tập ở đầu khung:** ① chọn giáo trình (nút `.courseBtn`) → ② chọn bài (◀ ô chọn ▶, có mục "★ Cả giáo trình") → dòng `#lessonNow` báo đang học gì → ③ các tab.
- **State:** `state.course`, `state.lesson` (id bài hoặc `"all"`), `state.scope` (`"lesson"` | `"multi"` | `"custom"`), `state.lessons` (các bài đã tick ở chế độ ôn nhiều bài), `state.custom` (id từ tự chọn).
- Mọi thay đổi đi qua `refreshPool()`. Hàm này tính `state.pool`, lưu localStorage, rồi render lại `#lessonNow`, tab Bài học, chữ tập viết, typing và tab đang mở.
- URL: `vocab.html?lesson=<id>` mở một bài, `?course=hsk2` mở một giáo trình. Không có tham số thì mở lại bài học lần trước.
- **Các tab:**
  - **Bài học:** gồm các khối `<details>`:
    - **Bài khoá:** bong bóng hội thoại A/B; "▶ Nghe cả đoạn" đọc lần lượt các câu (`playLines`).
    - **Ngữ pháp & mẫu câu.**
    - **Từ vựng:** mỗi từ là một `<details class="wordItem">`. Bấm vào từ sẽ mở phần tách bộ thủ/thành phần của từng chữ (`renderCharBreakdown`).
    - Có hai ô bật/tắt Pinyin và Nghĩa.
  - **Bài tập:** bài tập của các bài đang chọn (xem §5.8). Pinyin hiện trên từng từ (bật/tắt bằng ô Pinyin, class `hidePy`). Chỉ render lại khi tập bài thay đổi, để không mất tiến độ khi đổi bộ lọc.
  - **Nhập pinyin:** nhìn chữ hoặc nghe; có streak; báo riêng khi chỉ sai thanh.
  - **Trắc nghiệm:** 4 chế độ: `hanzi2meaning`, `meaning2hanzi`, `pinyin2hanzi`, `audio2hanzi`. Chỉ `hanzi2meaning` hiện đáp án là nghĩa, ba chế độ còn lại hiện chữ Hán. Đáp án nhiễu không được trùng chữ, trùng nghĩa hay trùng pinyin không dấu (ví dụ 他/她). Streak chỉ tính khi đúng ngay lần đầu.
  - **Flashcard.**
  - **Thanh điệu:** chọn thanh cho từng âm tiết của từ.
  - **Typing 1 phút:** gõ pinyin không dấu; chấp nhận `u`/`v` cho ü.
  - **Tập viết:** dùng chung engine chấm với `ja`, nhưng mẫu là font Noto Sans SC.
    - Xếp hạng chữ viết với mọi chữ trong `ALL_CHARS`.
    - **Không** kiểm tra số nét, vì không có dữ liệu số nét.
    - Ngưỡng `GRADE = { good: 1.6, pass: 3.2, bad: 5.2, tieMargin: 1.1, cap: 7 }`. Nếu chữ viết gần một chữ khác hơn chữ đích thì điểm bị giới hạn ≤ 40.
    - Ngưỡng này mới kiểm tra bằng cách dùng chữ in của font khác (Kaiti/Songti/PingFang) giả làm chữ viết tay: chữ đúng qua khoảng 96–100%, chữ sai qua 0%. **Chưa thử với chữ viết tay thật.**
- **Tách chữ** (`hanzi-parts.js`):
  - Dạng dữ liệu: `HANZI_PARTS[char] = [IDS, bộ thủ, pinyin, loại chữ, phần chỉ nghĩa, phần gợi âm]`.
  - `parseIds` đọc chuỗi IDS, các ký tự cấu trúc ⿰ ⿱ ⿲ … có tên tiếng Việt trong `IDC_NAMES`. Thành phần nào trùng với một dạng bộ thủ trong `RADICALS` thì hiện tên Hán Việt và nghĩa.
  - Pinyin hiển thị ưu tiên âm đọc trong từ (`ALL_CHARS`), vì từ điển chỉ ghi một cách đọc cho chữ đa âm.
  - Thêm từ mới thì **phải chạy lại script**:
    ```bash
    curl -LO https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt
    node tools/build-hanzi-parts.js dictionary.txt zh   # ghi zh/hanzi-parts.js, in các dòng pinyin bài khoá lệch
    ```
    Script cũng kiểm tra pinyin trong `texts.js` theo cách đọc của từ điển. Báo lệch ở 谁 shéi, 觉 jiào, 长 cháng, 便 pián là bình thường, vì từ điển chỉ có một cách đọc.

### 5.7 Bài khoá (`texts.js`)

- Dạng dữ liệu: `LESSON_TEXTS[lessonId] = [[tiêu đề tiếng Việt, [[người nói "A"|"B", chữ Hán, pinyin, tiếng Việt], …]], …]`. Pinyin của câu viết liền theo từ (`Nǐ jiào shénme míngzi?`).
- Bài khoá **do app tự soạn** theo chủ đề, ngữ pháp và từ vựng của từng bài. **Không chép nguyên văn sách**, vì sách có bản quyền. Khi thêm bài khoá, giữ nguyên nguyên tắc này và cố gắng chỉ dùng từ đã học đến bài đó.

### 5.8 Bài tập (`exercises.js`)

- `HSK_EXERCISES[lessonId]`, khoảng 22–25 câu mỗi bài (bài số đếm `num` 10 câu), cả hai giáo trình 755 câu. `common.js` gắn vào `lesson.exercises`. Không bắt buộc theo dạng đề HSK; mục tiêu là luyện **đủ mọi từ và mọi điểm ngữ pháp** của bài. Phương án đầu tiên là đáp án đúng.
  - `["l", câu đọc bằng TTS, [câu đáp đúng, sai…], nghĩa]`: nghe rồi chọn câu đáp.
  - `["c", câu có （　）, [từ đúng, sai…], nghĩa]`: điền chỗ trống.
  - `["r", câu hỏi, [câu trả lời đúng, sai…], nghĩa]`: chọn câu trả lời.
  - `["q", câu trả lời, [câu hỏi đúng, sai…], nghĩa]`: chọn câu hỏi phù hợp.
  - `["t", câu tiếng Việt, [câu tiếng Trung đúng, sai…], giải thích ngữ pháp]`: dịch Việt → Trung; phương án sai thường sai trật tự từ.
  - `["x", tình huống tiếng Việt, [câu nói đúng, sai…], giải thích]`: tình huống, bạn sẽ nói gì? 2 câu mỗi bài.
  - `["e", [câu đúng, câu sai…], giải thích ngữ pháp]`: chọn câu đúng ngữ pháp.
  - `["j", đoạn văn, câu ★, true|false, nghĩa]`: đúng / sai.
  - `["o", [các cụm theo thứ tự], nghĩa, [thứ tự khác cũng đúng]?]`: sắp xếp câu. Tiếng Trung hay đảo được trạng ngữ thời gian / chủ ngữ, nên hoặc gộp cụm để chỉ còn một thứ tự, hoặc liệt kê các thứ tự khác vào phần tử thứ 4.
  - Mỗi điểm ngữ pháp của bài có ít nhất một câu `t` và một câu `e`.
- Trang tự thêm phần **Nối từ với nghĩa** (`matchItems`): mọi từ của bài, chia nhóm khoảng 5 từ. Không cần soạn dữ liệu.
- **Chỉ dùng chữ có trong từ vựng giáo trình**, vì pinyin được sinh tự động: `segmentHanzi` tách từ theo từ dài nhất trong `ALL_WORDS`, chữ lẻ lấy từ `ALL_CHARS` rồi `HANZI_PARTS`. Có áp biến điệu như sách in: 个 → ge, 不 + thanh 4 → bú, 一 → yí/yì (trừ trong số đếm, ngày tháng).
- Cố gắng chỉ dùng chữ đã học đến bài đó. Sửa xong thì chạy `node tools/check-zh-exercises.js`. Lỗi: sai dạng, chữ ngoài từ vựng, **từ của bài chưa xuất hiện trong câu nào**. Cảnh báo: chữ của bài sau.
- **Không dùng lại câu mẫu, câu ngữ pháp hay câu bài khoá của bài** (kể cả tiêu đề bài như 你家有几口人？). Đặt ngữ cảnh mới; checker báo lỗi khi câu (tách theo ——) dài từ 6 chữ Hán trùng, chứa hoặc nằm trong câu mẫu.
- Tab Bài tập có ô "Chữ bài đúng / sai": tắt thì đoạn văn của dạng `j` thành bài nghe (🔊), chữ chỉ hiện sau khi trả lời (class `hideJudge` trên `#drillBody`, lưu ở `hanziJudgeTextHidden`).
- Tự soạn, không chép sách hay đề thi thật.

## 5b. Khoá tiếng Pháp (`fr/`)

Mục tiêu: nhìn chữ Pháp là đọc được (phát âm, không phải ngữ pháp). Không theo giáo trình nào; mọi nội dung do app tự soạn.

- **Thứ tự script:** `alphabet.html`: `data.js` → `words.js` → `common.js` → `alphabet.js`. `phonics.html`: `data.js` → `common.js` → `phonics.js`. `reading.html`: `words.js` → `common.js` → `reading.js`. `index.html`: `data.js`, `words.js`, script inline đếm số âm/từ/câu.
- **Ký hiệu trong dữ liệu:** `{…}` = chữ đang học (tô màu, `markedNodes`), `(…)` = chữ câm (bài Chữ câm), `‿` = nối âm trong câu (hiện dấu nối nhỏ, khi đọc/chấm coi là dấu cách), `"từ|nghĩa"` cho ví dụ. `plainFr` bỏ hết ký hiệu trước khi gửi TTS.
- **Giọng đọc:** `common.js` tự chèn ô "Giọng đọc" + nút Thử vào `.hero` của các trang có nạp nó. Mặc định chọn theo `VOICE_PREFER` (Google français → Audrey → Aurélie → Marie → Thomas → …), giọng fr-FR trước fr-CA, giọng hiệu ứng của macOS (`VOICE_NOVELTY`: Grandpa, Grandma, Jacques, Rocko, Eddy, Reed) xếp cuối. Người dùng chọn thì lưu `frVoiceName`. Người dùng từng chê giọng mặc định "ồm".
- **`common.js`:** `speak(text, el, rate)` giọng `fr-FR`; `speakSequence` đọc cả đoạn. `checkFrench(target, input, strict)` trả `"ok" | "accent" | "bad"`: bỏ dấu câu, không phân biệt hoa thường, gạch nối = dấu cách, `oe` = `œ`, `’` = `'`. `accentKeyboard` thêm hàng nút é è ê… (Shift = hoa). `renderOptions` dựng nút trắc nghiệm, chỉ tính đúng khi chọn đúng ngay lần đầu. `bindTabs` đọc `?tab=`.
- **Phần 1 (`alphabet`):** `FR_ALPHABET` (tên chữ, IPA, đọc gần đúng, ví dụ, lưu ý). Tab: Bảng chữ cái, Dấu & chữ ghép (`FR_ACCENTS`, `FR_LIGATURES`, `ACCENT_PAIRS`, cách gõ dấu), Nghe tên chữ (nhiễu ưu tiên `LETTER_CONFUSE`), Nghe đánh vần (đọc tên từng chữ, `ACCENT_SPELL`, chữ đôi = "deux L"), Chọn chữ đúng dấu (`accentVariants` sinh cách viết sai, loại trùng từ có thật trong `KNOWN_WORDS`). TTS đọc tên chữ bằng chính tên (`bé`, `effe`…), riêng Q đọc `"cu"`.
- **Phần 2 (`phonics`):** `FR_SOUND_GROUPS` = 30 âm, mỗi âm `[id, IPA, đọc gần đúng, cách viết, mẹo, ví dụ]`; mỗi ví dụ có **đúng một** cặp `{}`. Ví dụ của bảng âm cũng là câu hỏi bài "Âm nào?"; `SOUND_PARTNERS` là các cặp âm quá gần (é/è, o/ɔ, ø/œ…) không làm nhiễu của nhau. Ghép vần: `SYL_CONSONANTS` × `SYL_VOWELS`, c → qu, g → gu trước é/i/eu/in (`SYL_SOFT`). Bài tập: Âm nào?, Chữ câm (`SILENT_WORDS`, bấm chọn chữ câm; chữ trong nhóm chữ hay phụ âm đôi không tính câm), Nghe phân biệt (`MINIMAL_PAIRS`, **không** để hai từ đồng âm cùng nhóm), Nối âm (`LIAISON_ITEMS`: z/t/n/v/không nối). Quy tắc đọc là HTML tĩnh trong `phonics.html`.
- **Chữ → cách đọc** (`FR_SPELLING` trong `data.js`, 7 nhóm, 73 dòng): chiều ngược của bảng âm, nhìn chữ theo vị trí → đọc thế nào. Dòng `[chữ, khi nào, IPA ("∅" = câm), đọc gần đúng, mẹo, [ví dụ], họ?]`; mỗi ví dụ **đúng một** `{}` bao đúng phần đọc bằng IPA của dòng (`f{e}mme` → /a/). Tab "Chữ → cách đọc" có lọc theo nhóm + ô tìm (chỉ khớp tên chữ và phần tô màu). Bài "Đọc chữ": nhiễu lấy cách đọc khác của cùng họ → cùng nhóm, không trùng IPA, nên dòng mới **phải có IPA khác** các dòng cùng nhóm nếu là cách đọc khác. Phụ âm dùng `họ` (c, g, s, x…) để nhiễu cùng chữ.
- **Nghe riêng từng âm:** `SOUND_SAY` (`data.js`) map IPA → `[chữ cho TTS đọc, ghi chú?]`, vì TTS không đọc được IPA. Ưu tiên từ có thật chỉ gồm đúng âm đó (eau, où, oint, aïe, œil); phụ âm đọc kèm a (chat, rat). `sayButton(ipa, cls, fallback)` trong `phonics.js` biến phiên âm ở Bảng âm, đầu hàng/cột Ghép vần, Chữ → cách đọc và lời giải hai bài Âm nào? / Đọc chữ thành nút 🔊. Thêm âm/IPA mới thì thêm vào `SOUND_SAY` (thiếu thì nút đọc từ ví dụ đầu tiên).
- **Phần 3 (`reading`):** `FR_WORD_GROUPS` (179 từ, 9 chủ đề) và `FR_SENTENCE_GROUPS` (41 câu), đều `[chữ, IPA, nghĩa]`. IPA viết un = /ɛ̃/ cho khớp bảng âm. Ô chọn chủ đề áp dụng cho Từ vựng, Trắc nghiệm, Nghe & gõ, Flashcard. Trắc nghiệm: chữ → IPA, nghe → chữ, chữ → nghĩa; nhiễu ưu tiên từ giống mặt chữ, loại từ đồng âm (cùng IPA). Ô Phiên âm/Nghĩa là class `hideIpa` / `hideMeaning` trên `<body>`.
- Thêm từ/câu chỉ cần sửa `words.js`; thêm ví dụ âm sửa `data.js`. Câu có `‿` thì IPA cũng nên có `‿` ở cùng chỗ.

## 6. Độ tin cậy của nội dung (đọc trước khi sửa dữ liệu)

- **Danh sách từ của HSK 1 và HSK 2 là đúng.** Riêng việc xếp từ nào vào bài nào thì được dựng **theo trí nhớ** và theo tên bài, chưa đối chiếu với sách. HSK 2 có thể lệch nhiều hơn. Nếu có sách, ưu tiên sửa vị trí từ theo sách.
- Âm Hán Việt, nghĩa tiếng Việt, ngữ pháp, mẫu câu, tên và nghĩa của các bộ thủ hiếm đều do người soạn tự viết. Cần rà lại nếu phát hiện sai.
- Phát âm phụ thuộc giọng đọc TTS của trình duyệt.
- **Minna no Nihongo I:** danh sách và vị trí từ trong 25 bài được dựng **theo trí nhớ** (978 từ). Đã rà một lượt theo danh sách từ và ngữ pháp của sách bản 2 (đối chiếu bằng trí nhớ, chưa có sách thật): ngữ pháp khớp, chỉ bổ sung một số từ/câu giao tiếp bị thiếu. Từ L10 おく, L12 でも, L15 ごかぞく chưa chắc có trong danh sách của sách. Đã bỏ tên riêng và tên công ty hư cấu của sách. Nghĩa, âm Hán Việt và ngữ pháp do người soạn tự viết. Bài khoá và bài tập do app tự soạn, không chép sách.
- **Shinkanzen Master N2 Ngữ pháp:** số bài và số mẫu theo trang nhà xuất bản; tên mẫu bài 1–2 đã đối chiếu, các bài còn lại theo trí nhớ (xem §4.4). Giải thích, câu ví dụ và bài tập do app tự soạn.
- **Tiếng Pháp:** tên chữ, IPA, cách đọc gần đúng theo tiếng Việt, quy tắc, từ, câu và bài tập đều do người soạn tự viết theo hiểu biết chung (IPA theo giọng Pháp chuẩn, có chỗ đơn giản hoá: un = /ɛ̃/). Cách đọc "gần đúng theo tiếng Việt" chỉ là gợi ý. Phát âm dùng TTS nên vần ghép không có nghĩa (bảng Ghép vần) có thể bị đọc chưa chuẩn.
- **Mimikara Oboeru N2:** danh sách 1160 từ và thứ tự lấy theo mục lục tổng hợp trên mạng (§4.3), chưa so với sách in. Đã soạn lại đủ 14 unit theo mục lục đó (xem §4.3). Từ đã đối chiếu dùng câu ví dụ của sách. Từ chưa đối chiếu thì cụm từ và câu ví dụ là tự soạn. Bài tập, nghĩa và Hán Việt do app tự soạn.

## 7. Kiểm thử

Chưa có framework test. Cách kiểm tra đang dùng:

- Kiểm tra cú pháp: `node --check zh/*.js ja/*.js`.
- Kiểm tra logic thuần: dùng Node `eval` các file dữ liệu và phần đầu của `common.js` để test `checkPinyin`, dữ liệu trùng, số âm tiết…
- Kiểm tra trên trình duyệt: Chrome headless.
  - Chụp màn hình:
    ```bash
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
      --window-size=1200,1200 --virtual-time-budget=6000 --screenshot=out.png "http://localhost:8080/zh/vocab.html?lesson=l8"
    ```
  - Chạy thao tác tự động: tạo **tạm** một trang `zh/_test.html` nhúng `<iframe src="vocab.html">`. Trang này gọi hàm/biến trong iframe qua `iframe.contentWindow.eval(...)`, click phần tử, rồi ghi kết quả vào một `<pre>`. Đọc kết quả bằng `--dump-dom`, xong thì **xoá file tạm**.
  - Chrome headless không thu hẹp được dưới khoảng 500px. Muốn thử giao diện điện thoại thì nhúng iframe rộng 375px.
  - Virtual time của headless không chạy CSS transition. Muốn đo hiệu ứng thì phải dùng thời gian thật.

## 8. Ý tưởng / việc còn mở

- Thêm HSK 3+ (chỉ cần thêm dữ liệu, xem §5.2). Thêm unit / từ cho N2 (thêm vào `N2_UNITS` và `N2_EXERCISES`, xem §4.3), đối chiếu với sách Mimikara nếu có. Thêm Minna no Nihongo II (bài 26–50): thêm bài `m26`… vào `MNN_LESSONS` cùng bài khoá/bài tập, rồi bổ sung các dạng mới vào `FORMS` (thể ý chí, khả năng, bị động…).
- Đối chiếu vị trí từ trong 25 bài Minna với sách.
- Đối chiếu vị trí từ trong bài với sách HSK标准教程.
- Theo dõi tiến độ học, ví dụ đánh dấu bài đã học xong (hiện chỉ nhớ bài đang học).
- Dữ liệu số nét / thứ tự nét cho tập viết tiếng Trung.

## 9. Bản quyền dữ liệu

- `zh/hanzi-parts.js` trích từ `dictionary.txt` của [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), vốn lấy từ Unihan và CJKlib, giấy phép **GNU LGPL v3+**. Header của file và cuối trang `vocab.html` đã ghi nguồn. Giữ nguyên phần ghi nguồn này.
- Bài khoá, ví dụ, ngữ pháp, bài tập do app tự soạn (cả tiếng Trung lẫn tiếng Nhật). Tên giáo trình HSK Standard Course, Minna no Nihongo và Mimikara Oboeru chỉ dùng để chỉ cấu trúc bài học. Ngoại lệ: theo yêu cầu của người dùng, các từ N2 đã đối chiếu dùng câu ví dụ của sách Mimikara. Vì vậy nếu public repo thì cần cân nhắc phần này.
