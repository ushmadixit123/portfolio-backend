// server/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
// const errorHandler = require('./middleware/errorHandler');

// const contactRoutes = require('./routes/contactRoutes');
// const projectRoutes = require('./routes/projectRoutes');
// const experienceRoutes = require('./routes/experienceRoutes');

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Core middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger (helpful in dev)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// Routes
// app.use('/api/contact', contactRoutes);
// app.use('/api/projects', projectRoutes);
// app.use('/api/experience', experienceRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

// 404 handler for unmatched routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Centralized error handler (must be last)
// app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});