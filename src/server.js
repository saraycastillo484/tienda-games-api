
import app from './app.js';
import { config } from './config.js';

app.listen(config.port, () => {
  console.log(`Servidor escuchando en http://localhost:${config.port}`);
  console.log(`Docs: http://localhost:${config.port}/docs`);
});
