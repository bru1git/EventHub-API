import passport from 'passport';
export const authenticate = passport.authenticate('current', { session: false });
export const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Autenticación requerida' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'No tenés permisos para esta acción' });
  next();
};
