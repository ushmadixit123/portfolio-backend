// server/controllers/projectController.js
import Project from '../models/Project.js';
import asyncHandler from '../middleware/asyncHandler.js';

const notFoundIf = (res, doc) => {
  if (!doc) {
    res.status(404);
    throw new Error('Project not found');
  }
};

// GET /api/projects  (public)
export const getProjects = asyncHandler(async (req, res) => {
  const filter = req.query.featured === 'true' ? { featured: true } : {};
  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, count: projects.length, data: projects });
});

// GET /api/projects/:id  (public)
export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  notFoundIf(res, project);
  res.json({ success: true, data: project });
});

// POST /api/projects  (admin)
export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json({ success: true, data: project });
});

// PUT /api/projects/:id  (admin)
export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  notFoundIf(res, project);
  res.json({ success: true, data: project });
});

// DELETE /api/projects/:id  (admin)
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  notFoundIf(res, project);
  res.json({ success: true, message: 'Project deleted' });
});