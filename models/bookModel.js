'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    static associate(models) {
      // One Book belongs to one User
      Book.belongsTo(models.User, { foreignKey: 'userId' });
    }
  }
  Book.init(
    {
      title: DataTypes.STRING,
      author: DataTypes.STRING,
      price: DataTypes.DECIMAL,
      userId: DataTypes.INTEGER
    },
    {
      sequelize,
      modelName: 'Book',
    }
  );
  return Book;
};
