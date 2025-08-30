const userService = require("../services/userService");

exports.getUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

exports.getUser = async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

exports.createUser = async (req, res) => {
  const { name, email } = req.body;
  const newUser = await userService.addUser(name, email);
  res.status(201).json(newUser);
};
