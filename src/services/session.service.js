import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository.js';
import { AppError } from '../utils/errors.js';
const users = new UserRepository();
export class SessionService {
  async register(user) { return user; }
  async login(user) {
    if (!process.env.JWT_SECRET) throw new AppError('JWT_SECRET no configurado', 500);
    return jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
  }
  current(user) { return user; }
}
