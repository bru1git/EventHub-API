import { EventService } from '../services/event.service.js';
import { eventDTO } from '../dto/event.dto.js';
const service = new EventService();
export const create = async (req, res, next) => { try { res.status(201).json({ status: 'success', event: eventDTO(await service.create(req.body, req.user)) }); } catch (e) { next(e); } };
export const list = async (req, res, next) => { try { const result = await service.list(req.query); res.json({ ...result, data: result.data.map(eventDTO) }); } catch (e) { next(e); } };
export const get = async (req, res, next) => { try { res.json({ event: eventDTO(await service.get(req.params.id)) }); } catch (e) { next(e); } };
export const update = async (req, res, next) => { try { res.json({ event: eventDTO(await service.update(req.params.id, req.body, req.user)) }); } catch (e) { next(e); } };
export const changeStatus = async (req, res, next) => { try { res.json({ event: eventDTO(await service.changeStatus(req.params.id, req.body.status, req.user)) }); } catch (e) { next(e); } };
