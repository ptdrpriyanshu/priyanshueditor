import express from 'express';
import { getReviews, addReview, deleteReview } from '../services/reviewFallback.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * GET /api/reviews
 * Public: Get all client/creator reviews
 */
router.get('/', (req, res) => {
  try {
    const reviews = getReviews();
    return res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to load client reviews',
    });
  }
});

/**
 * POST /api/reviews
 * Public: Submit a new client/creator review
 */
router.post('/', (req, res) => {
  try {
    const { clientName, role, projectType, rating, quote } = req.body;

    if (!clientName || !clientName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Client / Creator name is required',
      });
    }

    if (!quote || quote.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Please write a short review (at least 5 characters)',
      });
    }

    const created = addReview({
      clientName,
      role,
      projectType,
      rating,
      quote,
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your review has been added.',
      data: created,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to submit review',
    });
  }
});

/**
 * DELETE /api/reviews/:id
 * Admin only: Delete a review
 */
router.delete('/:id', requireAuth, (req, res) => {
  const deleted = deleteReview(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Review not found',
    });
  }
  return res.status(200).json({
    success: true,
    message: 'Review deleted',
    data: deleted,
  });
});

export default router;
