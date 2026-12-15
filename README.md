# news-app — Контрольная точка: Sequelize + SQLite

## Предметная область

Новостной портал. Проект демонстрирует работу с моделями Sequelize, связью 1:N
и базовыми запросами к базе данных SQLite.

## Модели

### Category (категория новостей)

| Поле | Тип | Ограничения | Описание |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Идентификатор |
| name | STRING | NOT NULL, UNIQUE | Название категории |
| slug | STRING | NOT NULL, UNIQUE | URL-идентификатор |

### Article (новость)

| Поле | Тип | Ограничения | Описание |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Идентификатор |
| title | STRING | NOT NULL | Заголовок |
| content | TEXT | NOT NULL | Текст новости |
| author | STRING | NOT NULL | Автор |
| publishedAt | DATE | NOT NULL, default NOW | Дата публикации |
| views | INTEGER | NOT NULL, default 0 | Количество просмотров |
| categoryId | INTEGER | NOT NULL, FK → Category.id | Категория (связь 1:N) |

## Связь

`Category.hasMany(Article)` — одна категория содержит много статей.
`Article.belongsTo(Category)` — каждая статья принадлежит одной категории.
При удалении категории её статьи удаляются каскадно (`ON DELETE CASCADE`).


## Запуск

```bash
npm install
node seed.js      # создать таблицы и наполнить данными
node queries.js   # выполнить 5 запросов
