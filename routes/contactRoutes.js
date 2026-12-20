// server/routes/contactRoutes.js
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  createMessage,
  getMessages,
  markRead,
  deleteMessage,
} from '../controllers/contactController.js';
import adminAuth from '../middleware/adminAuth.js';

const router = Router();

// Limit spam: 5 messages per IP per hour
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages, please try again later.' },
});

router.post('/', contactLimiter, createMessage);
router.get('/', adminAuth, getMessages);
router.route('/:id').put(adminAuth, markRead).delete(adminAuth, deleteMessage);

export default router;