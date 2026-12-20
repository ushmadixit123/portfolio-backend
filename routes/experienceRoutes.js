// server/routes/experienceRoutes.js
import { Router } from 'express';
import {
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experienceController.js';
import adminAuth from '../middleware/adminAuth.js';

const router = Router();

router.route('/').get(getExperience).post(adminAuth, createExperience);
router
  .route('/:id')
  .put(adminAuth, updateExperience)
  .delete(adminAuth, deleteExperience);

export default router;