export const ticketDTO = ticket => ({
  id: ticket._id,
  user: ticket.user,
  event: ticket.event,
  status: ticket.status,
  quantity: ticket.quantity,
  reservationCode: ticket.reservationCode,
  createdAt: ticket.createdAt,
  cancelledAt: ticket.cancelledAt
});
