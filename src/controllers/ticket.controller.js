import { TicketService } from '../services/ticket.service.js';
import { ticketDTO } from '../dto/ticket.dto.js';
const service = new TicketService();
export const create = async (req, res, next) => { try { res.status(201).json({ ticket: ticketDTO(await service.create(req.params.eid, req.user, req.body.quantity ?? 1)) }); } catch (e) { next(e); } };
export const mine = async (req, res, next) => { try { const data = await service.myTickets(req.user); res.json({ data: data.map(ticketDTO) }); } catch (e) { next(e); } };
export const forEvent = async (req, res, next) => { try { const data = await service.forEvent(req.params.eid, req.user); res.json({ data: data.map(ticketDTO) }); } catch (e) { next(e); } };
export const cancel = async (req, res, next) => { try { res.json({ ticket: ticketDTO(await service.cancel(req.params.tid, req.user)) }); } catch (e) { next(e); } };
