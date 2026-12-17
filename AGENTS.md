# Quy ước dự án library

## Lệnh
- Chạy toàn bộ test: `npm test`
- Chạy thử lệnh không làm đổi dữ liệu thật: `node scripts/try.js books`
- Chạy thử tìm sách theo từ khóa: `node scripts/try.js find mạng`
- Chạy trực tiếp CLI: `node src/app.js <lệnh> [tham số]`

## Cấu trúc thư mục
- `src/app.js`: điểm vào CLI, xuất `run` và `USAGE`
- `src/dates.js`: hàm xử lý ngày (`today`, `addDays`, `daysBetween`, `formatDate`)
- `src/store.js`: đọc ghi JSON (`readData`, `writeData`) tôn trọng `APP_DATA`
- `data/`: dữ liệu mẫu (`books.json`, `readers.json`, `loans.json`)
- `test/contract.test.js`: bộ test hợp đồng
- `docs/contract.md`: đặc tả chuẩn các lệnh hiện có

## Quy ước code
- Dùng CommonJS (`require` / `module.exports`), không thêm thư viện ngoài.
- `run(params)` luôn trả về `{ code, lines, errors }`, không tự ghi `data/` ngoài `writeData`.
- Mọi phép tính ngày dùng `src/dates.js`, không tự `new Date()` để tránh lệch múi giờ.
- Chia hàm nhỏ rõ trách nhiệm, đặt tên tiếng Anh ngắn gọn hoặc tiếng Việt nhất quán.

## Không được làm
- Không sửa `data/`, `scripts/try.js`, `package.json`, `test/contract.test.js`, `docs/contract.md`.
- Không sửa spec đã duyệt khi đang làm task.
- Không gộp nhiều task vào một commit; mỗi task một commit nhỏ đúng phạm vi.
