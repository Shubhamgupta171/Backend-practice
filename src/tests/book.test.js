const request = require("supertest");
const app = require("../app");
const { sequelize, Book, User } = require("../../models");

beforeAll(async () => {
  await sequelize.sync({ force: true });

  // Create one user for book association
  await User.create({
    name: "Book Owner",
    email: "owner@example.com",
    password: "ownerpass",
  });
});

afterAll(async () => {
  await sequelize.close();
});

describe("Book API Tests", () => {
  test("POST /books -> should create a book", async () => {
    const res = await request(app).post("/books").send({
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      price: 499,
      userId: 1,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("The Great Gatsby");
  });

  test("GET /books -> should return all books", async () => {
    const res = await request(app).get("/books");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("POST /books -> validation error (missing price)", async () => {
    const res = await request(app).post("/books").send({
      title: "Incomplete Book",
      author: "Someone",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});
