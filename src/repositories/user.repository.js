import { UserDAO } from '../dao/user.dao.js';
export class UserRepository {
  constructor() { this.dao = new UserDAO(); }
  create(data) { return this.dao.create(data); }
  findByEmail(email) { return this.dao.findByEmail(email); }
  findById(id) { return this.dao.findById(id); }
}
