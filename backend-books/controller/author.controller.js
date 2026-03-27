const authors = require('../prisma/data/authors.json');

function getAuthors(req, res) {
  res.status(200).json(authors);
};

module.exports = {
  getAuthors
};