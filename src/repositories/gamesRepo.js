
import db from '../db.js';

export function createGame({ title, genre, price }) {
  const stmt = db.prepare('INSERT INTO games (title, genre, price) VALUES (?, ?, ?)');
  const info = stmt.run(title, genre, price);
  return { id: info.lastInsertRowid, title, genre, price };
}

export function listGames({ genre, name, page = 1, pageSize = 20 }) {
  const where = [];
  const params = [];
  if (genre) { where.push('LOWER(genre) = LOWER(?)'); params.push(genre); }
  if (name) { where.push('LOWER(title) LIKE LOWER(?)'); params.push(`%${name}%`); }
  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const offset = (page - 1) * pageSize;

  const rows = db.prepare(`
    SELECT id, title, genre, price
    FROM games
    ${whereSql}
    ORDER BY title ASC
    LIMIT ? OFFSET ?
  `).all(...params, pageSize, offset);

  const total = db.prepare(`SELECT COUNT(*) as c FROM games ${whereSql}`).get(...params).c;
  return { items: rows, page, pageSize, total };
}
