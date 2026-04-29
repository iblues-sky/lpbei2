import express from 'express';
import { createService, getServices, getServiceById, updateService, deleteService, getVendorServices } from '../controllers/serviceController.js';
import { authMiddleware, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, authorizeRole(['vendor']), createService);
router.get('/', getServices);
router.get('/my-services', authMiddleware, getVendorServices);
router.get('/:id', getServiceById);
router.put('/:id', authMiddleware, updateService);
router.delete('/:id', authMiddleware, deleteService);

export default router;
