const bookService = require("../services/bookService");

exports.getBooks = async (req, res) => {
  const books = await bookService.getAllBooks();
  res.json(books);
};

exports.getBook = async (req, res) => {
  const book = await bookService.getBookById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

exports.createBook = async (req, res) => {
  const { title, author } = req.body;
  const newBook = await bookService.addBook(title, author);
  res.status(201).json(newBook);
};
