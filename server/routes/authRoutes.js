import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { getDBStatus } from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import { loginRateLimiter, clearLoginAttempts } from '../middleware/rateLimiter.js';

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-fallback-secret-key-change-in-production-min-32-chars';
const IS_PROD = process.env.NODE_ENV === 'production';

// Cookie options
const getCookieOptions = () => ({
  httpOnly: true,
  secure: IS_PROD, // true in production (HTTPS)
  sameSite: IS_PROD ? 'strict' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

/**
 * POST /api/auth/login
 * Admin login endpoint with rate limiting, bcrypt verification, and HttpOnly session cookie
 */
router.post('/login', loginRateLimiter, async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required',
      });
    }

    const trimmedUsername = String(username).trim().toLowerCase();
    let user = null;

    if (getDBStatus()) {
      user = await User.findOne({ username: trimmedUsername });
    }

    // Fallback authentication if DB user not found or DB not yet connected,
    // verify against ADMIN_USERNAME and ADMIN_PASSWORD_HASH in environment
    if (!user) {
      const envAdminUser = (process.env.ADMIN_USERNAME || 'admin').toLowerCase();
      const envAdminHash = process.env.ADMIN_PASSWORD_HASH;

      if (trimmedUsername === envAdminUser && envAdminHash) {
        const isMatch = await bcrypt.compare(String(password), envAdminHash);
        if (isMatch) {
          user = {
            _id: 'env-admin',
            username: envAdminUser,
            role: 'admin',
          };
        }
      }
    } else {
      const isMatch = await user.comparePassword(String(password));
      if (!isMatch) {
        user = null;
      }
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    // Clear rate limiter tracking on successful login
    clearLoginAttempts(req.ip || req.connection?.remoteAddress);

    // Generate JWT
    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        role: user.role || 'admin',
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Set secure HttpOnly cookie
    res.cookie('admin_token', token, getCookieOptions());

    // Update last login if DB connected
    if (user.save && typeof user.save === 'function') {
      user.lastLogin = new Date();
      await user.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        username: user.username,
        role: user.role || 'admin',
      },
    });
  } catch (error) {
    console.error('[Auth] Login error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'An internal error occurred during login. Please try again.',
    });
  }
});

/**
 * POST /api/auth/logout
 * Clears HttpOnly session cookie
 */
router.post('/logout', (req, res) => {
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: IS_PROD ? 'strict' : 'lax',
  });

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

/**
 * GET /api/auth/me
 * Protected session check endpoint
 */
router.get('/me', requireAuth, (req, res) => {
  return res.status(200).json({
    success: true,
    authenticated: true,
    user: {
      username: req.user.username,
      role: req.user.role,
    },
  });
});

export default router;
