
import { Router } from 'express';
import { mine, cancel } from '../controllers/ticket.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import { ticketIdRule } from '../middlewares/validators.js';

const router = Router();

router.get('/my-tickets', authenticate, mine);

router.patch(
  '/:tid/cancel',
  authenticate,
  ticketIdRule,
  validate,
  cancel
);

export default router;
