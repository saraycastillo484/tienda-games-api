
import { ZodError } from 'zod';

export function notFound(req, res, next) {
  res.status(404).json({ error: 'Not Found' });
}

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: 'ValidationError', details: err.flatten() });
  }
  console.error(err);
  res.status(500).json({ error: 'InternalServerError' });
}
