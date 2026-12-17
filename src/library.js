const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');

function availableCopies(book, loans) {
  const borrowed = loans.filter(l => l.book === book.code && !l.return_date).length;
  return book.copies - borrowed;
}

function formatBookLine(book, loans) {
  return `${book.code} | ${book.name} | ${book.author} | còn ${availableCopies(book, loans)}/${book.copies}`;
}

function isOverdueLoan(loan, currentDate) {
  return !loan.return_date && daysBetween(loan.due_date, currentDate) > 0;
}

function listBooks() {
  const books = readData('books');
  const loans = readData('loans');
  return {
    code: 0,
    lines: books.map(b => formatBookLine(b, loans)),
  };
}

function nextLoanId(loans) {
  const maxNum = loans.reduce((max, l) => {
    const m = /^PM(\d+)$/.exec(l.code);
    return m ? Math.max(max, Number(m[1])) : max;
  }, 0);
  return 'PM' + String(maxNum + 1).padStart(3, '0');
}

function borrowBook(bookCode, readerCode) {
  if (!bookCode || !readerCode) {
    return { code: 1, errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'] };
  }
  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const book = books.find(b => b.code === bookCode);
  if (!book) return { code: 1, errors: [`Không có sách ${bookCode}`] };

  const reader = readers.find(r => r.code === readerCode);
  if (!reader) return { code: 1, errors: [`Không có bạn đọc ${readerCode}`] };

  const now = today();
  const readerLoans = loans.filter(l => l.reader === readerCode && !l.return_date);
  if (readerLoans.some(l => isOverdueLoan(l, now))) {
    return { code: 1, errors: [`${readerCode} có sách quá hạn, cần trả trước khi mượn`] };
  }
  if (readerLoans.length >= 3) {
    return { code: 1, errors: [`${readerCode} đang mượn 3 cuốn, không mượn thêm được`] };
  }
  if (availableCopies(book, loans) <= 0) {
    return { code: 1, errors: [`Sách ${bookCode} đã hết bản`] };
  }

  const code = nextLoanId(loans);
  const dueDate = addDays(now, 14);
  loans.push({
    code,
    book: bookCode,
    reader: readerCode,
    borrow_date: now,
    due_date: dueDate,
    return_date: null,
  });
  writeData('loans', loans);

  return {
    code: 0,
    lines: [`Đã tạo phiếu ${code}: ${bookCode} cho ${readerCode}, hạn trả ${formatDate(dueDate)}`],
  };
}

function returnBook(loanCode) {
  if (!loanCode) {
    return { code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] };
  }
  const loans = readData('loans');
  const loan = loans.find(l => l.code === loanCode);
  if (!loan) return { code: 1, errors: [`Không có phiếu ${loanCode}`] };
  if (loan.return_date) {
    return { code: 1, errors: [`Phiếu ${loanCode} đã trả ngày ${formatDate(loan.return_date)}`] };
  }

  const now = today();
  loan.return_date = now;
  writeData('loans', loans);

  const lateDays = daysBetween(loan.due_date, now);
  const suffix = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : '';
  return {
    code: 0,
    lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`],
  };
}

function listOverdue() {
  const now = today();
  const loans = readData('loans')
    .filter(l => isOverdueLoan(l, now))
    .sort((a, b) => a.due_date.localeCompare(b.due_date));

  if (!loans.length) {
    return { code: 0, lines: ['Không có phiếu quá hạn'] };
  }
  return {
    code: 0,
    lines: loans.map(l => `${l.code} | ${l.book} | ${l.reader} | hạn ${formatDate(l.due_date)} | trễ ${daysBetween(l.due_date, now)} ngày`),
  };
}

function normalizeText(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim();
}

function findBooks(keyword) {
  const query = normalizeText(keyword);
  if (!query) {
    return { code: 1, errors: ['Cách dùng: node src/app.js find <từ khóa>'] };
  }
  const books = readData('books');
  const loans = readData('loans');
  const matches = books.filter(
    b => normalizeText(b.name).includes(query) || normalizeText(b.author).includes(query)
  );
  if (!matches.length) {
    return { code: 0, lines: ['Không tìm thấy sách phù hợp'] };
  }
  return {
    code: 0,
    lines: matches.map(b => formatBookLine(b, loans)),
  };
}

module.exports = {
  availableCopies,
  formatBookLine,
  isOverdueLoan,
  listBooks,
  nextLoanId,
  borrowBook,
  returnBook,
  listOverdue,
  normalizeText,
  findBooks,
};
