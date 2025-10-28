
import { z } from 'zod';
import { createGame, listGames } from '../repositories/gamesRepo.js';

const gameSchema = z.object({
  title: z.string().min(1),
  genre: z.string().min(1),
  price: z.number().nonnegative()
});

export async function postGame(req, res, next) {
  try {
    const parsed = gameSchema.parse(req.body);
    const game = createGame(parsed);
    res.status(201).json(game);
  } catch (err) {
    next(err);
  }
}

export async function getGames(req, res, next) {
  try {
    const { genre, name, page = '1', pageSize = '20' } = req.query;
    const p = Math.max(1, parseInt(page, 10) || 1);
    const ps = Math.min(100, Math.max(1, parseInt(pageSize, 10) || 20));
    const data = listGames({ genre, name, page: p, pageSize: ps });
    res.json(data);
  } catch (err) {
    next(err);
  }
}
