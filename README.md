
# Tienda Games API (Pro)

API de tienda de videojuegos **lista para entregar**: validaciones, paginación, ordenación, Swagger, tests, Docker y scripts.

## TL;DR
```bash
cp .env.example .env
npm install
npm start
# abrir http://localhost:3000/docs
```

## Endpoints principales
- `GET /api/v1/sales` → ventas con **título**, **cantidad** y **precio total**.  
  Parámetros opcionales: `page`, `pageSize`, `sort` (date|total|title), `order` (asc|desc).
- `GET /api/v1/games` → juegos filtrados por `genre` y/o `name` (+ paginación `page`, `pageSize`).  
- `POST /api/v1/games` → crear juego `{ title, genre, price }` (validado con Zod).
- `POST /api/v1/sales/seed` → insertar datos masivos en `games` y `sales`.

## Modelo de datos
- **games**: `id`, `title`, `genre`, `price`, `created_at`
- **sales**: `id`, `game_id`, `date`, `quantity`, `unit_price`, `created_at`
  - Trigger `trg_sales_unit_price` congela `unit_price` con el precio actual del juego si no se envía.

## Paginación y ordenación
Respuestas paginadas devuelven `{ items, page, pageSize, total }`.

## Ejemplos rápidos
```bash
# Ventas ordenadas por total descendente (top)
curl "http://localhost:3000/api/v1/sales?sort=total&order=desc&page=1&pageSize=5"

# Juegos de género RPG que contengan 'witch' en el título
curl "http://localhost:3000/api/v1/games?genre=RPG&name=witch"
```

## Scripts útiles
```bash
npm run db:reset   # borra store.db
npm start          # arranca y auto-inicializa con schema.sql si no existe
npm test           # tests (vitest + supertest)
npm run lint       # ESLint
```

## Docker
```bash
docker compose up --build -d
# API en http://localhost:3000  | Docs en /docs
```

## Notas para la profe
- Relación **1:N**: un `game` aparece en muchas `sales` (FK `game_id`).
- `total_price` = `quantity * unit_price` (o `games.price` si no hay `unit_price`).
- Validaciones backend con **Zod**; seguridad básica con **Helmet**; logs con **morgan**.
- Documentación navegable con **Swagger UI** (`/docs`).

## Estructura
```
src/
  controllers/
  routes/
  repositories/
  middleware/
  app.js
  server.js
schema.sql
openapi.json
```

¡Éxitos!
