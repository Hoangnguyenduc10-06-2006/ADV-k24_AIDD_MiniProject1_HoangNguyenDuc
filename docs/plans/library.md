# Plan: Triển khai ứng dụng `library`

**Spec:** `docs/specs/library.md`

### Task 1: Cài đặt lệnh `books` và các hàm dùng chung
- Create: `src/library.js`
- Modify: `src/app.js`
- **Consumes:** `readData` (`src/store.js`), `today`, `daysBetween` (`src/dates.js`)
- **Produces:** `availableCopies()`, `formatBookLine()`, `isOverdueLoan()`, `listBooks()` (`src/library.js`)
- Run: `node scripts/try.js books`
- Expected: in 8 dòng sách, dòng đầu là `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát `0`

### Task 2: Cài đặt lệnh `borrow` tạo phiếu mượn
- Modify: `src/library.js`
- Modify: `src/app.js`
- **Consumes:** `readData`, `writeData` (`src/store.js`), `today`, `addDays`, `formatDate` (`src/dates.js`), `availableCopies()`, `isOverdueLoan()` (Task 1)
- **Produces:** `nextLoanId()`, `borrowBook()` (`src/library.js`)
- Run: `node scripts/try.js borrow S03 BD05 + books`
- Expected: in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` và dòng S03 đổi thành `còn 1/3`, mã thoát `0`

### Task 3: Cài đặt lệnh `return` và `overdue`
- Modify: `src/library.js`
- Modify: `src/app.js`
- **Consumes:** `readData`, `writeData` (`src/store.js`), `today`, `daysBetween`, `formatDate` (`src/dates.js`), `isOverdueLoan()` (Task 1)
- **Produces:** `returnBook()`, `listOverdue()` (`src/library.js`)
- Run: `npm test`
- Expected: `18` ca trong `test/contract.test.js` đều PASS (`0` ca trượt)

### Task 4: Cài đặt lệnh `find` và cập nhật `USAGE`
- Modify: `src/library.js`
- Modify: `src/app.js`
- **Consumes:** `readData` (`src/store.js`), `availableCopies()`, `formatBookLine()` (Task 1)
- **Produces:** `normalizeText()`, `findBooks()` (`src/library.js`)
- Run: `node scripts/try.js find mang`
- Expected: in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát `0`
