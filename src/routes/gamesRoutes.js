
import { Router } from 'express';
import { getGames, postGame } from '../controllers/gamesController.js';

const router = Router();
router.get('/', getGames);     // GET /api/v1/games
router.post('/', postGame);    // POST /api/v1/games
export default router;
