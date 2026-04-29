import express from 'express';
import { createBooking, getBooking, getCreatorBookings, getVendorBookings, acceptBooking, rejectBooking, completeBooking } from '../controllers/bookingController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createBooking);
router.get('/single/:id', getBooking);
router.get('/creator', authMiddleware, getCreatorBookings);
router.get('/vendor', authMiddleware, getVendorBookings);
router.put('/:id/accept', authMiddleware, acceptBooking);
router.put('/:id/reject', authMiddleware, rejectBooking);
router.put('/:id/complete', authMiddleware, completeBooking);

export default router;
