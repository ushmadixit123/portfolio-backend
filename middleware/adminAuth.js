// server/middleware/adminAuth.js
import crypto from 'crypto';

// Protects write routes with a shared secret sent as the x-admin-key header.
const adminAuth = (req, res, next) => {
  const expected = process.env.ADMIN_API_KEY || '';
  const provided = req.get('x-admin-key') || '';

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  const ok = expected.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!ok) {
    res.status(401);
    return next(new Error('Unauthorized'));
  }
  next();
};

export default adminAuth;