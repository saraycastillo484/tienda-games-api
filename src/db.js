
import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { config } from './config.js';

const dbPath = path.resolve(config.dbPath);
const db = new Database(dbPath);

export function bootstrap() {
  const hasGames = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='games'").get();
  if (!hasGames) {
    const schema = fs.readFileSync(path.resolve('schema.sql'), 'utf-8');
    db.exec(schema);
    console.log('DB inicializada con schema.sql');
  } else {
    db.pragma('foreign_keys = ON');
  }
}

export default db;
