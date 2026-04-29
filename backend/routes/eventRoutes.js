import express from 'express';
import { createEvent, getEvents, getEventById, updateEvent, deleteEvent, getCreatorEvents } from '../controllers/eventController.js';
import { authMiddleware, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, authorizeRole(['creator']), createEvent);
router.get('/', getEvents);
router.get('/my-events', authMiddleware, getCreatorEvents);
router.get('/:id', getEventById);
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

export default router;
