import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  status: { type: String, enum: ['active', 'cancelled'], default: 'active' },
  quantity: { type: Number, required: true, min: 1 },
  reservationCode: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  cancelledAt: { type: Date, default: null }
}, { versionKey: false });

ticketSchema.index({ user: 1, event: 1, status: 1 });
export default mongoose.model('Ticket', ticketSchema);
