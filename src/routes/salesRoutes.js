
import { Router } from 'express';
import { getSales, postSeed } from '../controllers/salesController.js';

const router = Router();
router.get('/', getSales);     // GET /api/v1/sales
router.post('/seed', postSeed);// POST /api/v1/sales/seed
export default router;
