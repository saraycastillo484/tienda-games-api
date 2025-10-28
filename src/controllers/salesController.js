
import { listSales, seedData } from '../repositories/salesRepo.js';

export async function getSales(req, res, next) {
  try {
    const { page = '1', pageSize = '20', sort = 'date', order = 'desc' } = req.query;
    const p = Math.max(1, parseInt(page, 10) || 1);
    const ps = Math.min(100, Math.max(1, parseInt(pageSize, 10) || 20));
    const data = listSales({ page: p, pageSize: ps, sort, order });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function postSeed(req, res, next) {
  try {
    const result = seedData(req.body || {});
    res.json(result);
  } catch (err) {
    next(err);
  }
}
