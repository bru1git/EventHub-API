
import { Router } from 'express';
import {
  create,
  list,
  get,
  update,
  changeStatus
} from '../controllers/event.controller.js';
import {
  create as createTicket,
  forEvent
} from '../controllers/ticket.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import {
  eventRules,
  idRule,
  eventIdRule,
  ticketRules,
  statusRule
} from '../middlewares/validators.js';

const router = Router();

router.get('/', list);

router.post(
  '/',
  authenticate,
  authorize('organizer', 'admin'),
  eventRules,
  validate,
  create
);

router.get('/:id', idRule, validate, get);

router.put(
  '/:id',
  authenticate,
  authorize('organizer', 'admin'),
  idRule,
  validate,
  update
);

router.patch(
  '/:id/status',
  authenticate,
  authorize('organizer', 'admin'),
  idRule,
  statusRule,
  validate,
  changeStatus
);

router.post(
  '/:eid/tickets',
  authenticate,
  eventIdRule,
  ticketRules,
  validate,
  createTicket
);

router.get(
  '/:eid/tickets',
  authenticate,
  authorize('organizer', 'admin'),
  eventIdRule,
  validate,
  forEvent
);

export default router;
