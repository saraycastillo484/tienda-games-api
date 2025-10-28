
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import db, { bootstrap } from './db.js';
import gamesRoutes from './routes/gamesRoutes.js';
import salesRoutes from './routes/salesRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';

bootstrap();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ ok: true, name: 'tienda-games-api', version: '1.1.0' });
});

// Swagger docs
const openapi = JSON.parse(fs.readFileSync('openapi.json', 'utf-8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.use('/api/v1/games', gamesRoutes);
app.use('/api/v1/sales', salesRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
