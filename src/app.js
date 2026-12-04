import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import passport from 'passport';
import configurePassport from './config/passport.js';
import sessionsRouter from './routes/sessions.routes.js';
import eventsRouter from './routes/events.routes.js';
import ticketsRouter from './routes/tickets.routes.js';
import { notFoundHandler, errorHandler } from './middlewares/error.middleware.js';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
configurePassport(passport);
app.use(passport.initialize());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'EventHub API' }));
app.use('/api/sessions', sessionsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/tickets', ticketsRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
