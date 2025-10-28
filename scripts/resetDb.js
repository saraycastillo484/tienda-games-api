
import fs from 'fs';
import path from 'path';
import { config } from '../src/config.js';

const dbPath = path.resolve(config.dbPath);
if (fs.existsSync(dbPath)) {
  fs.rmSync(dbPath);
  console.log('DB eliminada:', dbPath);
} else {
  console.log('No existe DB para eliminar:', dbPath);
}
