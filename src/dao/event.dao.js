import Event from '../models/event.model.js';

export class EventDAO {
  create(data) { return Event.create(data); }
  findById(id) { return Event.findById(id).populate('organizer', 'first_name last_name email'); }
  update(id, data) { return Event.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('organizer', 'first_name last_name'); }
  async list(filter, options) {
    const { page, limit, sort } = options;
    const [data, total] = await Promise.all([
      Event.find(filter).populate('organizer', 'first_name last_name').sort(sort)
        .skip((page - 1) * limit).limit(limit),
      Event.countDocuments(filter)
    ]);
    return { data, page, limit, total, totalPages: Math.ceil(total / limit) };
  }
}
