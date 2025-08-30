const User = require("../models/userModel");

class UserService {
  async getAllUsers() {
    return await User.findAll();
  }

  async getUserById(id) {
    return await User.findByPk(id);
  }

  async addUser(name, email) {
    return await User.create({ name, email });
  }
}

module.exports = new UserService();
