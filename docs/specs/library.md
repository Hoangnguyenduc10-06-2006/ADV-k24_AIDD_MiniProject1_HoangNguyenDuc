# Spec: Quản lý thư viện câu lạc bộ đọc sách (`library`)

Người duyệt: Hoàng Nguyễn Đức · Trạng thái: đã duyệt

## User story
Là chị Ngọc (thủ thư câu lạc bộ đọc sách), mình muốn có công cụ dòng lệnh để xem sách còn, tìm nhanh sách theo tên hoặc tác giả, tạo phiếu mượn, trả sách và xem phiếu quá hạn, để trả lời nhanh thành viên hỏi mượn sách và theo dõi đúng hạn trả.

## Tiêu chí chấp nhận

1. `node scripts/try.js books` → in danh sách sách theo thứ tự dữ liệu, có dòng `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.
2. `node scripts/try.js borrow S03 BD05` → tạo phiếu mới hạn 14 ngày, in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
3. `node scripts/try.js borrow S03 BD05 + books` → ghi nhận phiếu mới và giảm số bản còn của S03 thành `còn 1/3`, mã thoát 0.
4. `node scripts/try.js borrow S99 BD01` → báo lỗi `Không có sách S99`, mã thoát 1.
5. `node scripts/try.js borrow S02 BD05` → báo lỗi `Sách S02 đã hết bản`, mã thoát 1.
6. `node scripts/try.js borrow S05 BD04` → báo lỗi `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát 1.
7. `node scripts/try.js return PM004` → ghi nhận trả đúng hạn, in `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.
8. `node scripts/try.js return PM003` → ghi nhận trả trễ hạn, in `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.
9. `node scripts/try.js return PM999` → báo lỗi `Không có phiếu PM999`, mã thoát 1.
10. `node scripts/try.js overdue` → in phiếu quá hạn theo hạn sớm trước, có dòng `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, mã thoát 0.
11. `node scripts/try.js find mang` → tìm theo tên sách không phân biệt hoa thường hay dấu tiếng Việt, in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát 0.
12. `node scripts/try.js find hung` → tìm theo tên tác giả không phân biệt hoa thường hay dấu tiếng Việt, in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.
13. `node scripts/try.js find khongco` → khi không có sách nào khớp từ khóa, in `Không tìm thấy sách phù hợp`, mã thoát 0.
14. `node scripts/try.js find` → khi thiếu từ khóa, báo lỗi `Cách dùng: node src/app.js find <từ khóa>`, mã thoát 1.

## Ngoài phạm vi
- Không làm phân trang, sắp xếp nhiều tiêu chí hay tìm kiếm nâng cao cho lệnh `books` và `find`.
- Không làm lệnh thêm, sửa hoặc xóa sách và bạn đọc.
- Không làm giao diện web, HTTP API hay lưu cơ sở dữ liệu ngoài các tệp JSON trong `data/`.
