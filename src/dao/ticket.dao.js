import Ticket from '../models/ticket.model.js';
import mongoose from 'mongoose';

export class TicketDAO {
  create(data) { return Ticket.create(data); }
  findById(id) { return Ticket.findById(id); }
  findActiveByUserAndEvent(user, event) { return Ticket.findOne({ user, event, status: 'active' }); }
  myTickets(user) {
    return Ticket.find({ user }).populate({ path: 'event', select: 'title date location category price status' })
      .sort({ createdAt: -1 });
  }
  forEvent(event) {
    return Ticket.find({ event }).populate('user', 'first_name last_name email').sort({ createdAt: -1 });
  }
  update(id, data) { return Ticket.findByIdAndUpdate(id, data, { new: true, runValidators: true }); }
  async occupiedQuantity(event) {
    const eventId = new mongoose.Types.ObjectId(String(event));
    const result = await Ticket.aggregate([
      { $match: { event: eventId, status: 'active' } },
      { $group: { _id: null, quantity: { $sum: '$quantity' } } }
    ]);
    return result[0]?.quantity || 0;
  }
}
