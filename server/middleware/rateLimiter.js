// In-memory IP tracking for login attempts
const loginAttempts = new Map();

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

export const loginRateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection?.remoteAddress || 'unknown';
  const now = Date.now();

  const record = loginAttempts.get(ip);

  if (!record) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return next();
  }

  // Reset if window has elapsed
  if (now - record.firstAttempt > WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return next();
  }

  if (record.count >= MAX_ATTEMPTS) {
    const remainingTime = Math.ceil((WINDOW_MS - (now - record.firstAttempt)) / 1000 / 60);
    return res.status(429).json({
      success: false,
      message: `Too many failed login attempts. Please try again in ${remainingTime} minute(s).`,
    });
  }

  record.count += 1;
  loginAttempts.set(ip, record);
  next();
};

export const clearLoginAttempts = (ip) => {
  if (ip) loginAttempts.delete(ip);
};
