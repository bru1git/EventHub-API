import jwt from 'jsonwebtoken';
import { SessionService } from '../services/session.service.js';
import { userDTO } from '../dto/user.dto.js';
const service = new SessionService();
const cookieOptions = () => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 24 * 60 * 60 * 1000 });
export const register = (req, res) => res.status(201).json({ status: 'success', user: userDTO(req.user) });
export const login = async (req, res, next) => {
  try {
    const token = await service.login(req.user);
    res.cookie('token', token, cookieOptions());
    res.json({ status: 'success', user: userDTO(req.user) });
  } catch (e) { next(e); }
};
export const current = (req, res) => res.json({ status: 'success', user: userDTO(req.user) });
export const logout = (_req, res) => res.clearCookie('token', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' }).json({ status: 'success', message: 'Sesión cerrada' });
