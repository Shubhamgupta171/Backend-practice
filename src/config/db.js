const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("mydb", "postgres", "mypassword", {
  host: "localhost",
  dialect: "postgres",
});

sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Error: " + err));

module.exports = sequelize;
