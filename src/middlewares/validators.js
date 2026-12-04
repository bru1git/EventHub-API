
import { body, param } from 'express-validator';

export const registerRules = [
  body('first_name').trim().notEmpty(),
  body('last_name').trim().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const loginRules = [
  body('email').isEmail(),
  body('password').notEmpty()
];

export const eventRules = [
  body('title').trim().notEmpty(),
  body('description').notEmpty(),
  body('category').trim().notEmpty(),
  body('date').isISO8601(),
  body('location').trim().notEmpty(),
  body('capacity').isInt({ min: 1 }),
  body('price').isFloat({ min: 0 })
];

export const idRule = [param('id').isMongoId()];
export const eventIdRule = [param('eid').isMongoId()];
export const ticketIdRule = [param('tid').isMongoId()];

export const ticketRules = [
  body('quantity').optional().isInt({ min: 1 })
];

export const statusRule = [
  body('status').isIn(['draft', 'published', 'cancelled', 'finished'])
];
