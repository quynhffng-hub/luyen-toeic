# Luyện TOEIC 4 kỹ năng

Website học TOEIC bằng tiếng Việt: kho bài tập theo kỹ năng (Nghe, Nói, Đọc, Viết), mục Luyện đề riêng theo Part 1 đến 7, từ vựng ôn ngắt quãng, trang Trò chơi riêng (leo ải nhớ từ, đấu với linh vật, phiêu lưu đọc hiểu), thi thử và lộ trình 400 lên 750+.

Bài đọc (Part 6, 7 và đọc hiểu trong Kho bài) chia đôi màn hình: bài đọc một bên, câu hỏi một bên, mỗi bên cuộn riêng; điện thoại dựng dọc thì chia trên dưới. Kéo vạch giữa để đổi cỡ, hoặc bấm "Gộp một cột" để xem như trang thường.

## Chạy

Mở `index.html` bằng Chrome. Không cần cài đặt.

Đưa lên GitHub Pages: **Settings → Pages → Deploy from a branch → main → / (root) → Save**.

## Bật đăng nhập (Firebase, gói Spark miễn phí)

1. Vào https://console.firebase.google.com, tạo một dự án.
2. **Authentication → Get started → Email/Password → Enable → Save**.
3. **Firestore Database → Create database**, chọn chế độ production.
4. Tab **Rules** của Firestore: dán nội dung tệp `firestore.rules`, bấm **Publish**.
5. **Project settings → General → Your apps → Web (`</>`)**, đăng ký ứng dụng, chép `apiKey` và `projectId` vào `FIREBASE` ở đầu tệp `taikhoan.js`.

Hai giá trị này được phép công khai, dữ liệu được bảo vệ bằng luật ở bước 4. Khi để trống, trang ẩn phần đăng nhập và lưu tiến độ trên trình duyệt.

## Tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Khung trang và giao diện |
| `data.js` | Từ vựng, câu hỏi Nghe Đọc |
| `words.js` | Từ vựng mở rộng |
| `basic.js` | Từ thông dụng kèm nghĩa cho trò Nối chữ |
| `canh.js` | Đồ vật, hiện trường, chân dung tự vẽ của trò phá án Đêm Sương Dimlow |
| `vuan.js` | Chín vụ án theo chủ đề từ vựng: báo cáo, lời khai, câu hỏi và lời giải |
| `vuan2.js` | Ba vụ án tiếp theo, khó dần (tiếng Anh dài hơn, câu hỏi suy luận, đến 5 manh mối và 6 nghi phạm) |
| `vuan3.js` | Ba vụ án nữa (vụ 13 đến 15), cũng khó và dài như vuan2.js |
| `vuan4.js` | Vụ 16 đến 18: xây dựng, phòng thí nghiệm, nhà máy |
| `vuan5.js` | Vụ 19 đến 21: tuyển dụng, cửa hàng bách hóa, hội nghị công nghệ |
| `haidang.js` | Trò giải đố đọc hiểu Hải Đăng Quillhaven, phần 1: sáu nơi, truyện và tranh (tự soạn, tự vẽ) |
| `haidang2.js` | Phần 2 của trò chơi: sáu nơi nữa, và câu đố thêm cho phần 1 |
| `haidang3.js` | Phần 3 của trò chơi: sáu nơi, 37 câu đố, câu chuyện những phong thư xanh. 138 câu tính từ phần 1 |
| `haidang4.js` | Phần 4 của trò chơi: sáu nơi, 38 câu đố, câu chuyện chiếc hộp sáu chữ cái. Bốn phần đầu có 176 câu |
| `haidang5.js` | Phần 5 của trò chơi: sáu nơi, 42 câu đố, câu chuyện người giấu tên trả tiền giúp cả đảo. Cả năm phần có 218 câu |
| `chude.js` | Từ và nghĩa theo 20 chủ đề cho trò Đấu chủ đề |
| `lexicon.js` | Danh sách từ kiểm tra chính tả, từ dự án SCOWL (`LICENSE-SCOWL.txt`) |
| `skills.js` | Tranh, đề Nói Viết, ngữ pháp, lộ trình |
| `part12.js` | Thêm tranh Part 1 và câu Part 2 cho Luyện đề |
| `part34.js` | Thêm hội thoại Part 3 và bài nói Part 4 |
| `part567.js` | Thêm Part 5, 6, 7 và đề Nói, Viết |
| `tranh.js` | 28 tranh (8 tranh cuối dành cho đề Nói và Viết số 5-8) và câu hỏi tranh chỉ có trong Kho bài |
| `de.js` | Ba đề thi thử 50 câu, câu hỏi riêng không có trong phần luyện tập |
| `de2.js` | Đề thi thử số 4, 5, 6, cùng cấu trúc với `de.js` |
| `de3.js` | Đề thi thử số 7, 8, 9, cùng cấu trúc với `de.js` |
| `de4.js` | Đề thi thử số 10 đến 13, mỗi đề khó hơn đề trước |
| `de5.js` | Đề thi thử Nghe và Đọc số 14 đến 17, chặng mới từ vừa sức đến khó (tự viết) |
| `de6.js` | Đề 200 câu số 1 (mã 18), đủ số câu từng part như thi thật, 120 phút (tự viết). Có hàm `build200` dựng đề |
| `de7.js` | Đề 200 câu số 2 (mã 19), khó hơn đề số 1 một chút (tự viết) |
| `de8.js` | Đề 200 câu số 3 (mã 20), khó hơn đề số 2 (tự viết) |
| `de9.js` | Đề 200 câu số 4 (mã 21), khó hơn đề số 3 (tự viết) |
| `de10.js` | Đề 200 câu số 5 (mã 22), khó hơn đề số 4 (tự viết) |
| `de11.js` | Đề 200 câu số 6 (mã 23), khó hơn đề số 5 (tự viết) |
| `de12.js` | Đề 200 câu số 7 (mã 24), khó hơn đề số 6 (tự viết) |
| `de14.js` | Đề 200 câu số 8 (mã 30), khó hơn đề số 7 (tự viết) |
| `de15.js` | Đề 200 câu số 9 (mã 31), khó hơn đề số 8 (tự viết) |
| `de16.js` | Đề 200 câu số 10 (mã 32), khó nhất (tự viết) |
| `de17.js` | Đề 200 câu số 11 (mã 33), dễ nhất, chỉ dùng kiến thức chặng 400 đến 500 (tự viết) |
| `de18.js` | Đề 200 câu số 12 (mã 34), dùng kiến thức chặng 500 đến 600 (tự viết) |
| `de19.js` | Đề 200 câu số 13 (mã 35), dùng kiến thức chặng 600 đến 700 (tự viết) |
| `de20.js` | Đề 200 câu số 14 (mã 36), dùng kiến thức chặng 700 đến 750+ (tự viết) |
| `de21.js` | Đề 200 câu số 15 (mã 37), chỉ dùng kiến thức chặng 400 đến 500 (tự viết) |
| `de22.js` | Đề 200 câu số 16 (mã 38), dùng kiến thức chặng 500 đến 600 (tự viết) |
| `de23.js` | Đề 200 câu số 17 (mã 39), dùng kiến thức chặng 600 đến 700 (tự viết) |
| `de24.js` | Đề 200 câu số 18 (mã 40), dùng kiến thức chặng 700 đến 750+ (tự viết) |
| `de25.js` | Đề 200 câu số 19 (mã 41), dùng kiến thức chặng 400 đến 500 (tự viết) |
| `de26.js` | Đề 200 câu số 20 (mã 42), dùng kiến thức chặng 500 đến 600 (tự viết) |
| `tranhde.js` | Sáu tranh Part 1 cho đề 200 câu số 8 đến 10 (tự vẽ) |
| `de13.js` | Đề thi thử Nghe và Đọc số 18 đến 22 (mã 25 đến 29), khó dần từ mức 450 đến trên 750 (tự viết) |
| `denv.js` | Đề thi thử Nói và Viết số 1 đến 8 |
| `denv2.js` | Đề thi thử Nói và Viết số 9 đến 12, khó dần, kèm 4 tranh mới (tự viết, tự vẽ) |
| `denv3.js` | Đề thi thử Nói và Viết số 13 đến 15, chặng mới từ vừa sức đến khó, kèm 2 tranh mới (tự viết, tự vẽ) |
| `kho.js` | Nội dung Kho bài tập, chia theo kỹ năng |
| `khode.js` | Bài theo dạng đề TOEIC chỉ có trong Kho bài |
| `doc.js` | Bài đọc hiểu Part 7 loại 1, 2 và 3 đoạn văn |
| `noiviet.js` | Kho Nói và Viết: bài luyện từng bước cho mỗi dạng câu, và bài theo dạng đề (tự soạn) |
| `nen.js` | Động từ tả tranh, từ dễ nhầm, ngữ pháp cơ bản, giới từ (câu tự soạn) |
| `nguphap.js` | Ngữ pháp mức 700+: 6 bài giảng, 72 câu Part 5, 36 câu sửa lỗi (tự soạn) |
| `lotrinh.js` | Lộ trình bốn chặng điểm: chia chủ đề từ vựng, điểm ngữ pháp và kiến thức bốn kỹ năng theo chặng (tự soạn) |
| `tuvung.js` | 390 từ và cụm từ thêm sau, 26 chủ đề (tự soạn) |
| `tucap.js` | 300 từ và cụm từ theo bốn bậc khó dần, 20 chủ đề (tự soạn) |
| `tucap5.js` | Bậc 5: 195 từ và cụm từ hướng tới 750 trở lên, 13 chủ đề (tự soạn) |
| `nangcao.js` | Part 3, 4, 7 mức khó, có bảng biểu và bài đọc 1-3 văn bản dài (tự soạn) |
| `nghe.js` | Bài nghe thêm: 8 tranh tự vẽ cho Part 1, Part 2, 3, 4 (tự soạn) |
| `docthem.js` | Bài đọc thêm cho Part 5, 6, 7 (tự soạn) |
| `bac.js` | Luyện theo bậc: bài Nghe và Đọc, bốn bậc khó dần (tự soạn) |
| `bacnv.js` | Luyện theo bậc: bài Nói và Viết, kèm 4 tranh mới (tự soạn, tự vẽ) |
| `le.js` | Bài lẻ trong Kho bài: bài ngắn cho bốn kỹ năng, chia theo bốn chặng điểm (tự soạn) |
| `pet.js` | Hai linh vật Thỏ Trắng và Hải Cẩu Trắng, các giai đoạn lớn và tủ đồ (thỏ tự vẽ) |
| `haicau.js` | Hải Cẩu Trắng và tủ đồ riêng, cắt theo đúng đường thân (hải cẩu lấy từ ảnh chủ trang gửi, đồ tự vẽ) |
| `dothem.js` | Tủ đồ đợt 2: kẹp nhỏ hình trái cây và bánh, mũ, áo cho cả hai bạn, bộ tiên cá cho hải cẩu, hai căn phòng mới |
| `dothem2.js` | Tủ đồ đợt 3: áo polo sọc, bộ Noel, mũ len kính đỏ (ảnh người dùng gửi, đã tách nền) |
| `dodep.js` | Tủ đồ đợt 4: 34 món đồ quý dùng chung cho cả hai bạn, giá 220 đến 3500 xu, càng đắt càng lộng lẫy |
| `dodep2.js` | Tủ đồ đợt 5: 22 món màu dịu dùng chung cho cả hai bạn, giá 130 đến 1700 xu (trường bào đỏ và đôi súng chạm hoa văn dùng tranh chủ trang gửi, còn lại tự vẽ) |
| `bieucam.js` | 23 biểu cảm của thỏ và hải cẩu, phản ứng theo việc học (đúng, sai, chuỗi, kết quả cuối bài), tư thế nằm ngửa phơi bụng khi được vuốt ve |
| `haicau.svg`, `haicau-180.png`, `chia-se.png` | Biểu tượng trang và ảnh hiện khi chia sẻ link (hình hải cẩu) |
| `taikhoan.js` | Đăng nhập và lưu tiến độ bằng Firebase |
| `cham.js` | Máy chấm Nói và Viết chạy trên trình duyệt: kiểm tra yêu cầu của đề, độ dài, số liệu, lỗi ngữ pháp và chính tả thường gặp (điểm ước lượng) |
| `hoithoai.js` | Trò chuyện theo chủ đề với linh vật: 18 hội thoại đóng vai, ba mức, có câu gợi ý và phản ứng theo từ khóa (tự soạn) |
| `tanchuyen.js` | Tán gẫu tự do bằng tiếng Anh và bộ nhắc lỗi câu chat, chạy ngay trên trình duyệt, không cần AI |
| `phatam.js` | Chấm phát âm phần Nói: so từng từ, dò âm sai, tốc độ, chỗ ngừng, độ lên xuống của giọng |
| `firestore.rules` | Luật bảo vệ dữ liệu, dán vào Firebase |
| `app.js` | Xử lý bài học, trò chơi, thi thử, tiến độ |
| `build.py` | Gộp thành một tệp `luyen-toeic.html` để gửi hoặc mở ngoại tuyến |

Tiến độ học lưu trên trình duyệt. Mic dùng nhận giọng nói của trình duyệt; Chrome có thể gửi âm thanh đến máy chủ của Google để chuyển thành chữ.

Câu hỏi tự soạn theo dạng đề TOEIC, không phải đề của ETS. TOEIC là nhãn hiệu của ETS; dự án này không liên kết với ETS.
