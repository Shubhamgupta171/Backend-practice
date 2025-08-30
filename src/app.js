//express+routes
const express = require("express");
const bodyParser = require("body-parser");
const Joi = require("joi");
const { sequelize, User, Book } = require("../models");

const app = express();
app.use(bodyParser.json());

// Joi Schemas
const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const bookSchema = Joi.object({
  title: Joi.string().min(2).required(),
  author: Joi.string().min(2).required(),
  price: Joi.number().positive().required(),
  userId: Joi.number().optional(),
});

// Routes
app.get("/", (req, res) => res.send("Server is running..."));

app.post("/users", async (req, res) => {
  try {
    const { error } = userSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/books", async (req, res) => {
  try {
    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const book = await Book.create(req.body);
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/books", async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// module.exports = { app, sequelize };

module.exports = app;
