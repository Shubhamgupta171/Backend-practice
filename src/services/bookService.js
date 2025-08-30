// const Book = require("../models/bookModel");
const Book = require("../../models/bookModel");


class BookService {
  async getAllBooks() {
    return await Book.findAll();
  }

  async getBookById(id) {
    return await Book.findByPk(id);
  }

  async addBook(title, author) {
    return await Book.create({ title, author });
  }
}

module.exports = new BookService();
