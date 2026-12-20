// server/controllers/contactController.js
import ContactMessage from '../models/ContactMessage.js';
import asyncHandler from '../middleware/asyncHandler.js';

const notFoundIf = (res, doc) => {
  if (!doc) {
    res.status(404);
    throw new Error('Message not found');
  }
};

// POST /api/contact  (public)
export const createMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  await ContactMessage.create({ name, email, message });
  res.status(201).json({ success: true, message: 'Message sent' });
});

// GET /api/contact  (admin)
export const getMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json({ success: true, count: messages.length, data: messages });
});

// PUT /api/contact/:id  (admin) — mark as read
export const markRead = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  notFoundIf(res, msg);
  res.json({ success: true, data: msg });
});

// DELETE /api/contact/:id  (admin)
export const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  notFoundIf(res, msg);
  res.json({ success: true, message: 'Message deleted' });
});