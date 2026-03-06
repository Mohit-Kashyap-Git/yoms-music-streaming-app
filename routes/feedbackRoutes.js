const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getAllFeedback,
  deleteFeedback,
} = require('../controllers/feedbackController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

// submit feedback as authenticated user
router.post('/', authenticate, submitFeedback);

// admin endpoints
router.get('/', authenticate, authorize('admin'), getAllFeedback);
router.delete('/:id', authenticate, authorize('admin'), deleteFeedback);

module.exports = router;