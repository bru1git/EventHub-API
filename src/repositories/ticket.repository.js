import { TicketDAO } from '../dao/ticket.dao.js';
export class TicketRepository {
  constructor() { this.dao = new TicketDAO(); }
  create(data) { return this.dao.create(data); }
  findById(id) { return this.dao.findById(id); }
  findActiveByUserAndEvent(user, event) { return this.dao.findActiveByUserAndEvent(user, event); }
  myTickets(user) { return this.dao.myTickets(user); }
  forEvent(event) { return this.dao.forEvent(event); }
  update(id, data) { return this.dao.update(id, data); }
  occupiedQuantity(event) { return this.dao.occupiedQuantity(event); }
}
