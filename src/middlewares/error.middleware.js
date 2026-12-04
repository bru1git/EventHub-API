import { AppError } from '../utils/errors.js';
export function notFoundHandler(req, res, next) {
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
}
export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'El recurso ya existe' });
  if (err.name === 'CastError') return res.status(400).json({ message: 'Identificador inválido' });
  const status = err.statusCode || 500;
  res.status(status).json({ message: status === 500 ? 'Error interno del servidor' : err.message });
}
