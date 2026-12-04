import crypto from 'crypto';
import { TicketRepository } from '../repositories/ticket.repository.js';
import { EventService } from './event.service.js';
import { AppError } from '../utils/errors.js';
import { sendTicketConfirmation } from '../utils/mailer.js';
const tickets = new TicketRepository();
const events = new EventService();
export class TicketService {
  async create(eventId, user, quantity = 1) {
    const event = await events.get(eventId);
    if (event.status !== 'published') throw new AppError('El evento no está publicado', 409);
    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) throw new AppError('Cantidad inválida', 400);
    if (await tickets.findActiveByUserAndEvent(user._id, eventId)) throw new AppError('Ya tenés una inscripción activa para este evento', 409);
    const occupied = await tickets.occupiedQuantity(event._id);
    if (occupied + Number(quantity) > event.capacity) throw new AppError('No hay cupos suficientes', 409);
    const reservationCode = crypto.randomBytes(5).toString('hex').toUpperCase();
    const ticket = await tickets.create({ user: user._id, event: eventId, quantity: Number(quantity), reservationCode });
    try {
      await sendTicketConfirmation({ to: user.email, name: user.first_name, event, quantity: ticket.quantity, reservationCode });
    } catch (error) { console.error('No se pudo enviar el email:', error.message); }
    return ticket;
  }
  myTickets(user) { return tickets.myTickets(user._id); }
  async forEvent(eventId, user) {
    const event = await events.get(eventId);
    events.assertOwner(event, user);
    return tickets.forEvent(eventId);
  }
  async cancel(ticketId, user) {
    const ticket = await tickets.findById(ticketId);
    if (!ticket) throw new AppError('Inscripción no encontrada', 404);
    if (user.role !== 'admin' && String(ticket.user) !== String(user._id)) throw new AppError('No podés cancelar esta inscripción', 403);
    if (ticket.status === 'cancelled') throw new AppError('La inscripción ya está cancelada', 409);
    return tickets.update(ticketId, { status: 'cancelled', cancelledAt: new Date() });
  }
}
