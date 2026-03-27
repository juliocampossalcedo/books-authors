const books = require('../prisma/data/books.json');

function getBooks (req, res) {
  res.status(200).json(books);
};

module.exports = {
  getBooks
};