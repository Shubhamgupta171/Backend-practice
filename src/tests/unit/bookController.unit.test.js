//Unit tests for bookController.js
jest.mock("../../../models/bookModel", () => ({
  create: jest.fn(),
}));

const Book = require("../../../models/bookModel");

Book.create.mockResolvedValue({ id: 1, title: "Test", author: "Me" });

describe("Book Controller - Unit Tests", () => {
  test("placeholder test", () => {
    expect(true).toBe(true);
  });
});
