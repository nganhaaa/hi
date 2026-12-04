# CLAUDE.md — Language Lab (Tiếng Nhật + Tiếng Trung)

Web app học ngôn ngữ cho người Việt, gồm hai phần **hoàn toàn tách biệt**:

- **Tiếng Nhật** (`ja/`): Hiragana Katakana Lab. Học mặt chữ kana.
- **Tiếng Trung** (`zh/`): khoá học theo giáo trình **HSK Standard Course 1–2 (HSK标准教程)**. Lộ trình: Pinyin & thanh điệu → Bộ thủ → Bài học & từ vựng.

Trang chủ `index.html` ở thư mục gốc cho chọn một trong hai. Toàn bộ giao diện, nội dung và thông báo đều bằng **tiếng Việt**.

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
index.html            Trang chủ: 2 thẻ Tiếng Nhật / Tiếng Trung, hiện kỷ lục typing của mỗi bên
serve.py              Server dev không cache
tools/
  build-hanzi-parts.js  Tạo lại zh/hanzi-parts.js + kiểm tra pinyin bài khoá (xem §5.6)
ja/                   App tiếng Nhật (một trang)
  index.html  styles.css  app.js
zh/                   Khoá tiếng Trung (nhiều trang, dùng chung CSS + JS)
  index.html          Tổng quan: 3 bước + danh sách bài theo giáo trình (tab HSK 1 / HSK 2)
  pinyin.html  pinyin.js          Phần 1: Pinyin & thanh điệu
  radicals.html radicals.js       Phần 2: Bộ thủ (214 bộ Khang Hy)
  vocab.html   vocab.js           Phần 3: Bài học & từ vựng (trang lớn nhất)
  common.js           Code dùng chung: pinyin, phát âm, helper, ALL_WORDS/ALL_CHARS
  data.js             Dữ liệu giáo trình: bài, từ, ngữ pháp, mẫu câu, dữ liệu bảng pinyin
  texts.js            Bài khoá (hội thoại) cho từng bài
  radicals-data.js    Bộ thủ: 47 bộ thường gặp (chi tiết) + 214 bộ Khang Hy
  hanzi-parts.js      Dữ liệu tách chữ (IDS) cho mọi chữ trong từ vựng (do script sinh ra)
  styles.css          CSS chung cho mọi trang zh/
```

Trang chủ, `ja/` và `zh/` dùng CSS riêng. Nút chuyển ngôn ngữ (`.langSwitch`) có ở đầu cả ba.

## 3. Quy ước code chung

- JS là **classic script**, không dùng module. Các file chia sẻ biến qua global scope (`const`/`function` cấp cao nhất). **Thứ tự `<script>` rất quan trọng**, xem §5.1.
- Không dùng thư viện. Tạo DOM bằng `document.createElement`/`replaceChildren`, không dùng `innerHTML` với dữ liệu.
- Mỗi trang có object `refs` (tham chiếu DOM) và object state riêng, cùng các hàm `render*`, `next*Question`, `bind*`, `init()`.
- Code được chia mục bằng comment `// ---------- Tên mục ----------`.
- CSS dùng biến trong `:root`: `--accent`, `--accent-soft`, `--ink`, `--muted`, `--line`, `--ok`, `--bad`, `--control-h: 44px`. Bố cục dùng grid/flex, có breakpoint `@media (max-width: 900px)`.
- `ja/` có màu nhấn cam `#e95f3a`, `zh/` có màu nhấn đỏ `#c8372d`.
- `localStorage` luôn bọc trong `try/catch`, và trang vẫn phải chạy khi không có storage. Các khoá đang dùng:
  - `kanaTypingBest`: kỷ lục WPM tiếng Nhật.
  - `hanziTypingBest`: kỷ lục WPM tiếng Trung.
  - `hanziVocabLast`: `{ course, lessonByCourse: { hsk1: id, hsk2: id } }`, tức giáo trình và bài đang học.
- Tab dùng `.tab[data-tab=X]` và `#tab-X.tabBody`. Streak dùng badge `.streak` + `bumpStreak()`, có hiệu ứng `.bump`.
- Khi bản sửa có thể thấy được trên giao diện, hãy kiểm tra bằng Chrome headless (§7) trước khi báo xong.

## 4. App tiếng Nhật (`ja/`)

Một trang, toàn bộ logic nằm trong `ja/app.js`.

- **Bộ lọc** (sidebar): Hiragana/Katakana; phạm vi theo bảng, theo hàng hoặc chọn lẻ; các tuỳ chọn dakuten, handakuten, っ, chữ nhỏ (ゃゅょ), "chỉ hàng K".
- **Câu hỏi về từ** chỉ dùng từ mà *mọi* chữ đều nằm trong pool đã lọc (`buildWordPool`, cho phép ー).
- **Tab:**
  - **Nhập romaji:** có streak, không lặp lại chữ vừa hỏi. Đã bấm "Ra đáp án" thì câu đó không được cộng streak.
  - **Chọn chữ:** đáp án nhiễu không được trùng romaji hay trùng kana.
  - **Flashcard.**
  - **Bảng chữ cái:** có phát âm `ja-JP`.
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

## 5. Khoá tiếng Trung (`zh/`)

### 5.1 Thứ tự nạp script

| Trang | Thứ tự `<script>` |
|---|---|
| `index.html` | `data.js`, `radicals-data.js`, script inline |
| `pinyin.html` | `data.js` → `common.js` → `pinyin.js` |
| `radicals.html` | `data.js` → `common.js` → `radicals-data.js` → `radicals.js` |
| `vocab.html` | `data.js` → `texts.js` → `radicals-data.js` → `hanzi-parts.js` → `common.js` → `vocab.js` |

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

## 6. Độ tin cậy của nội dung (đọc trước khi sửa dữ liệu)

- **Danh sách từ của HSK 1 và HSK 2 là đúng.** Riêng việc xếp từ nào vào bài nào thì được dựng **theo trí nhớ** và theo tên bài, chưa đối chiếu với sách. HSK 2 có thể lệch nhiều hơn. Nếu có sách, ưu tiên sửa vị trí từ theo sách.
- Âm Hán Việt, nghĩa tiếng Việt, ngữ pháp, mẫu câu, tên và nghĩa của các bộ thủ hiếm đều do người soạn tự viết. Cần rà lại nếu phát hiện sai.
- Phát âm phụ thuộc giọng đọc TTS của trình duyệt.

## 7. Kiểm thử

Chưa có framework test. Cách kiểm tra đang dùng:

- Kiểm tra cú pháp: `node --check zh/*.js ja/app.js`.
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

- Thêm HSK 3+ (chỉ cần thêm dữ liệu, xem §5.2).
- Đối chiếu vị trí từ trong bài với sách HSK标准教程.
- Theo dõi tiến độ học, ví dụ đánh dấu bài đã học xong (hiện chỉ nhớ bài đang học).
- Dữ liệu số nét / thứ tự nét cho tập viết tiếng Trung.

## 9. Bản quyền dữ liệu

- `zh/hanzi-parts.js` trích từ `dictionary.txt` của [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), vốn lấy từ Unihan và CJKlib, giấy phép **GNU LGPL v3+**. Header của file và cuối trang `vocab.html` đã ghi nguồn. Giữ nguyên phần ghi nguồn này.
- Bài khoá, ví dụ, ngữ pháp do app tự soạn. Tên giáo trình HSK Standard Course chỉ dùng để chỉ cấu trúc bài học.
