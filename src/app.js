// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const { listBooks, borrowBook, returnBook, listOverdue, findBooks } = require('./library');

const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js find <từ khóa>                  tìm sách theo tên hoặc tác giả',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
];

function run(params) {
  const [command, arg1, arg2] = params;
  if (command === 'books') return listBooks();
  if (command === 'find') return findBooks(params.slice(1).join(' '));
  if (command === 'borrow') return borrowBook(arg1, arg2);
  if (command === 'return') return returnBook(arg1);
  if (command === 'overdue') return listOverdue();
  return { code: 1, errors: USAGE };
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
