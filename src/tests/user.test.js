const request = require("supertest");
const app = require("../app");
const { sequelize, User } = require("../../models"); 

beforeAll(async () => {
  await sequelize.sync({ force: true }); // reset DB before running tests
});

afterAll(async () => {
  await sequelize.close();
});

describe("User API Tests", () => {
  test("POST /users -> should create a user", async () => {
    const res = await request(app)
      .post("/users")
      .send({
        name: "Shubham",
        email: "shubham@example.com",
        password: "secret123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Shubham");
  });

  test("GET /users -> should return all users", async () => {
    const res = await request(app).get("/users");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("POST /users -> validation error (invalid email)", async () => {
    const res = await request(app)
      .post("/users")
      .send({
        name: "Invalid",
        email: "not-an-email",
        password: "pass1234",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});
