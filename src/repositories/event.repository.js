import { EventDAO } from '../dao/event.dao.js';
export class EventRepository {
  constructor() { this.dao = new EventDAO(); }
  create(data) { return this.dao.create(data); }
  findById(id) { return this.dao.findById(id); }
  update(id, data) { return this.dao.update(id, data); }
  list(filter, options) { return this.dao.list(filter, options); }
}
