
import 'dotenv/config';

export const config = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  dbPath: process.env.DB_PATH || './store.db'
};
