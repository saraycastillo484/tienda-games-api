
import db from '../db.js';

const SORT_MAP = {
  date: 's.date',
  total: '(s.quantity * COALESCE(s.unit_price, g.price))',
  title: 'g.title'
};

export function listSales({ page = 1, pageSize = 20, sort = 'date', order = 'desc' }) {
  const offset = (page - 1) * pageSize;
  const sortCol = SORT_MAP[sort] || SORT_MAP.date;
  const ord = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

  const rows = db.prepare(`
    SELECT
      s.id,
      s.date,
      g.title AS game_title,
      s.quantity,
      ROUND((s.quantity * COALESCE(s.unit_price, g.price)), 2) AS total_price
    FROM sales s
    JOIN games g ON g.id = s.game_id
    ORDER BY ${sortCol} ${ord}, s.id DESC
    LIMIT ? OFFSET ?
  `).all(pageSize, offset);

  const total = db.prepare('SELECT COUNT(*) as c FROM sales').get().c;
  return { items: rows, page, pageSize, total };
}

export function seedData({ games = [], sales = [] }) {
  const insertGame = db.prepare('INSERT INTO games (title, genre, price) VALUES (?, ?, ?)');
  const insertSale = db.prepare('INSERT INTO sales (game_id, date, quantity, unit_price) VALUES (?, ?, ?, ?)');

  const tx = db.transaction(() => {
    for (const g of games) insertGame.run(g.title, g.genre, g.price);
    for (const s of sales) insertSale.run(s.game_id, s.date, s.quantity, s.unit_price ?? null);
  });

  tx();
  return { ok: true, counts: { games: games.length, sales: sales.length } };
}
