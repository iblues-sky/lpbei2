import express from 'express';
import { sendMessage, getMessages, getConversations, markAsRead } from '../controllers/messageController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, sendMessage);
router.get('/', authMiddleware, getMessages);
router.get('/conversations', authMiddleware, getConversations);
router.put('/:messageId/read', authMiddleware, markAsRead);

export default router;
