
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  genre TEXT NOT NULL,
  price REAL NOT NULL CHECK (price >= 0),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price REAL, -- precio congelado al momento de la venta
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_games_genre_title ON games(genre, title);
CREATE INDEX IF NOT EXISTS idx_sales_game_date ON sales(game_id, date);

-- Trigger válido: después de insertar, si no se envió unit_price, se fija al precio actual del juego
CREATE TRIGGER IF NOT EXISTS trg_sales_unit_price
AFTER INSERT ON sales
FOR EACH ROW
WHEN NEW.unit_price IS NULL
BEGIN
  UPDATE sales
  SET unit_price = (SELECT price FROM games WHERE id = NEW.game_id)
  WHERE id = NEW.id;
END;

-- Datos de ejemplo
INSERT INTO games (title, genre, price) VALUES
  ('The Legend of Zelda: Breath of the Wild', 'Adventure', 59.99),
  ('God of War', 'Action', 49.99),
  ('Mario Kart 8 Deluxe', 'Racing', 39.99),
  ('Hollow Knight', 'Metroidvania', 14.99),
  ('Celeste', 'Platformer', 19.99),
  ('The Witcher 3: Wild Hunt', 'RPG', 29.99),
  ('Stardew Valley', 'Simulation', 14.99);

INSERT INTO sales (game_id, date, quantity) VALUES
  (1, '2025-09-01', 2),
  (2, '2025-09-03', 1),
  (3, '2025-09-05', 3),
  (4, '2025-09-07', 5),
  (5, '2025-10-01', 1),
  (6, '2025-10-10', 2),
  (7, '2025-10-15', 4);
