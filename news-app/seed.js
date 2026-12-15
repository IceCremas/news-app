const { sequelize, Category, Article } = require('./models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✔ Подключение установлено');

    await sequelize.sync({ force: true });
    console.log('✔ Таблицы созданы');

    const categories = await Category.bulkCreate([
      { name: 'Технологии', slug: 'tech' },
      { name: 'Спорт', slug: 'sport' },
      { name: 'Культура', slug: 'culture' },
    ]);
    console.log(`✔ Добавлено категорий: ${categories.length}`);

    const articles = await Article.bulkCreate([
      {
        title: 'Новый релиз Node.js',
        content: 'Вчера вышла новая версия Node.js с улучшенной производительностью.',
        author: 'Иван Петров',
        views: 120,
        categoryId: categories[0].id,
      },
      {
        title: 'Sequelize 7: что нового',
        content: 'Организация Sequelize анонсировала крупное обновление ORM.',
        author: 'Мария Сидорова',
        views: 85,
        categoryId: categories[0].id,
      },
      {
        title: 'Чемпионат мира по футболу',
        content: 'Сборная России вышла в полуфинал после серии пенальти.',
        author: 'Алексей Кузнецов',
        views: 340,
        categoryId: categories[1].id,
      },
      {
        title: 'Новая выставка в Эрмитаже',
        content: 'Открылась экспозиция современного искусства начала XXI века.',
        author: 'Ольга Смирнова',
        views: 60,
        categoryId: categories[2].id,
      },
      {
        title: 'Курс биткоина обновил максимум',
        content: 'Криптовалюта достигла рекордной отметки за последние полгода.',
        author: 'Дмитрий Волков',
        views: 210,
        categoryId: categories[0].id,
      },
    ]);
    console.log(`✔ Добавлено статей: ${articles.length}`);

    await sequelize.close();
    console.log('✔ Соединение закрыто');
  } catch (err) {
    console.error('✘ Ошибка:', err);
    await sequelize.close();
    process.exit(1);
  }
}

seed();