import User from '../models/user.model.js';

export class UserDAO {
  create(data) { return User.create(data); }
  findByEmail(email) { return User.findOne({ email }).select('+password'); }
  findById(id) { return User.findById(id); }
}
