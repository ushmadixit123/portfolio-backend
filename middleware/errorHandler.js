// server/middleware/errorHandler.js

// Catches any request that didn't match a route and forwards it as a 404 error.
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found: ${req.originalUrl}`));
};

// Central error handler: always responds with the same JSON shape.
export const errorHandler = (err, req, res, next) => {
  let status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Server error';

  // Mongoose validation failure (e.g. a required field is missing)
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  // Malformed ObjectId in a URL like /api/projects/:id
  if (err.name === 'CastError') {
    status = 400;
    message = `Invalid ${err.path}`;
  }

  res.status(status).json({
    success: false,
    message,
    // Only expose the stack trace outside production
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};