// server/controllers/experienceController.js
import Experience from '../models/Experience.js';
import asyncHandler from '../middleware/asyncHandler.js';

const notFoundIf = (res, doc) => {
  if (!doc) {
    res.status(404);
    throw new Error('Experience not found');
  }
};

// GET /api/experience  (public)
export const getExperience = asyncHandler(async (req, res) => {
  const items = await Experience.find().sort({ order: 1, startDate: -1 });
  res.json({ success: true, count: items.length, data: items });
});

// POST /api/experience  (admin)
export const createExperience = asyncHandler(async (req, res) => {
  const item = await Experience.create(req.body);
  res.status(201).json({ success: true, data: item });
});

// PUT /api/experience/:id  (admin)
export const updateExperience = asyncHandler(async (req, res) => {
  const item = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  notFoundIf(res, item);
  res.json({ success: true, data: item });
});

// DELETE /api/experience/:id  (admin)
export const deleteExperience = asyncHandler(async (req, res) => {
  const item = await Experience.findByIdAndDelete(req.params.id);
  notFoundIf(res, item);
  res.json({ success: true, message: 'Experience deleted' });
});