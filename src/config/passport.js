import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { UserRepository } from '../repositories/user.repository.js';
import { hashPassword, comparePassword } from '../utils/password.js';

const users = new UserRepository();

export default function configurePassport(passport) {
  passport.use('register', new LocalStrategy(
    { usernameField: 'email', passwordField: 'password', passReqToCallback: true },
    async (req, email, password, done) => {
      try {
        const normalized = email.toLowerCase().trim();
        if (await users.findByEmail(normalized)) return done(null, false, { message: 'El email ya está registrado' });
        const user = await users.create({
          first_name: req.body.first_name,
          last_name: req.body.last_name,
          email: normalized,
          password: await hashPassword(password),
          role: 'user'
        });
        return done(null, user);
      } catch (error) { return done(error); }
    }
  ));
  passport.use('login', new LocalStrategy(
    { usernameField: 'email', passwordField: 'password' },
    async (email, password, done) => {
      try {
        const user = await users.findByEmail(email.toLowerCase().trim());
        if (!user || !(await comparePassword(password, user.password)))
          return done(null, false, { message: 'Credenciales inválidas' });
        return done(null, user);
      } catch (error) { return done(error); }
    }
  ));
  passport.use('current', new JwtStrategy({
    jwtFromRequest: ExtractJwt.fromExtractors([
      req => req?.cookies?.token || null,
      ExtractJwt.fromAuthHeaderAsBearerToken()
    ]),
    secretOrKey: process.env.JWT_SECRET
  }, async (payload, done) => {
    try {
      const user = await users.findById(payload.sub);
      return user ? done(null, user) : done(null, false);
    } catch (error) { return done(error, false); }
  }));
}
