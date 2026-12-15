const { sequelize, Category, Article } = require('./models');

async function runQueries() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log('\n=== 1. Все статьи (findAll) ===');
    const allArticles = await Article.findAll();
    allArticles.forEach((a) => console.log(`#${a.id} ${a.title} (${a.author})`));
d
    console.log('\n=== 2. Статья по id (findByPk) ===');
    const one = await Article.findByPk(1);
    console.log(one ? `#${one.id} ${one.title}` : 'Не найдено');

    console.log('\n=== 3. Статьи автора (where) ===');
    const byAuthor = await Article.findAll({ where: { author: 'Иван Петров' } });
    byAuthor.forEach((a) => console.log(`#${a.id} ${a.title}`));


    console.log('\n=== 4. Статьи с категориями (include) ===');
    const withCategory = await Article.findAll({
      include: [{ model: Category, as: 'category' }],
    });
    withCategory.forEach((a) =>
      console.log(`#${a.id} ${a.title} — [${a.category.name}]`)
    );

    console.log('\n=== 5. Создание новой статьи (create) ===');
    const newArticle = await Article.create({
      title: 'Свежая новость',
      content: 'Только что добавленная статья.',
      author: 'Редактор',
      views: 0,
      categoryId: 1,
    });
    console.log(`✔ Создана статья #${newArticle.id}: ${newArticle.title}`);

    await sequelize.close();
    console.log('\n✔ Соединение закрыто');
  } catch (err) {
    console.error('✘ Ошибка:', err);
    await sequelize.close();
    process.exit(1);
  }
}

runQueries();