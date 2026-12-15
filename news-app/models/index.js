const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false,
});

const Category = require('./Category')(sequelize);
const Article = require('./Article')(sequelize);

Category.hasMany(Article, {
  foreignKey: { name: 'categoryId', allowNull: false },
  as: 'articles',
  onDelete: 'CASCADE',
});
Article.belongsTo(Category, {
  foreignKey: { name: 'categoryId', allowNull: false },
  as: 'category',
});

module.exports = { sequelize, Category, Article };