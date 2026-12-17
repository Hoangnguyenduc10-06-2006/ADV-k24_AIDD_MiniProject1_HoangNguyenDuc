const { readData } = require('./store');
const { daysBetween } = require('./dates');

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

module.exports = {
  availableCopies,
  formatBookLine,
  isOverdueLoan,
  listBooks,
};
