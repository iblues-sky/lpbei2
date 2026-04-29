import express from 'express';
import { getUserProfile, updateUserProfile, updateBankDetails } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/:id', getUserProfile);
router.put('/profile', authMiddleware, updateUserProfile);
router.put('/bank-details', authMiddleware, updateBankDetails);

export default router;
