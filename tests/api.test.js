
import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('Tienda Games API', () => {
  let server;
  beforeAll(() => {
    server = app;
  });

  it('GET / debe responder ok', async () => {
    const res = await request(server).get('/');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it('GET /api/v1/games lista paginada', async () => {
    const res = await request(server).get('/api/v1/games?page=1&pageSize=5');
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty('total');
  });

  it('GET /api/v1/sales devuelve ventas con total_price', async () => {
    const res = await request(server).get('/api/v1/sales');
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
    expect(res.body.items[0]).toHaveProperty('total_price');
  });
});
