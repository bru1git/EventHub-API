import { EventRepository } from '../repositories/event.repository.js';
import { TicketRepository } from '../repositories/ticket.repository.js';
import { AppError } from '../utils/errors.js';
const events = new EventRepository();
const tickets = new TicketRepository();
export class EventService {
  async create(data, user) {
    const date = new Date(data.date);
    if (date <= new Date()) throw new AppError('La fecha del evento no puede estar en el pasado', 400);
    return events.create({ ...data, date, organizer: user._id, status: data.status === 'published' ? 'published' : 'draft' });
  }
  async list(query) {
    const filter = {};
    for (const key of ['status', 'category', 'location']) if (query[key]) filter[key] = key === 'location' ? { $regex: query[key], $options: 'i' } : query[key];
    if (query.from || query.to) {
      filter.date = {};
      if (query.from) filter.date.$gte = new Date(query.from);
      if (query.to) filter.date.$lte = new Date(query.to);
    }
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
    const allowedSort = ['date', 'title', 'price', 'createdAt'];
    const sortBy = allowedSort.includes(query.sort) ? query.sort : 'date';
    const direction = query.order === 'desc' ? -1 : 1;
    return events.list(filter, { page, limit, sort: { [sortBy]: direction } });
  }
  async get(id) {
    const event = await events.findById(id);
    if (!event) throw new AppError('Evento no encontrado', 404);
    return event;
  }
  async update(id, data, user) {
    const event = await this.get(id);
    this.assertOwner(event, user);
    if (event.status === 'cancelled') throw new AppError('No se puede modificar un evento cancelado', 409);
    if (data.date && new Date(data.date) <= new Date()) throw new AppError('La fecha no puede estar en el pasado', 400);
    if (data.capacity !== undefined) {
      const occupied = await tickets.occupiedQuantity(event._id);
      if (Number(data.capacity) < occupied) throw new AppError('La capacidad no puede ser menor a las inscripciones activas', 409);
    }
    delete data.organizer;
    delete data.status;
    return events.update(id, data);
  }
  async changeStatus(id, status, user) {
    const event = await this.get(id);
    this.assertOwner(event, user);
    if (event.status === 'cancelled') throw new AppError('El evento ya está cancelado', 409);
    if (!['draft', 'published', 'cancelled', 'finished'].includes(status)) throw new AppError('Estado inválido', 400);
    return events.update(id, { status });
  }
  assertOwner(event, user) {
    if (user.role !== 'admin' && String(event.organizer?._id || event.organizer) !== String(user._id))
      throw new AppError('Solo el organizador dueño o un admin puede realizar esta acción', 403);
  }
}
