
// This file defines feedback routes for submission and review operations.
// It connects feedback requests with the feedbackController.

const express = require('express');
const router = express.Router();
const {submitFeedback,getAllFeedback,deleteFeedback} = require('../controllers/feedbackController');
const { authenticate, authorize } = require('../middleware/authMiddleware');


router.post('/', authenticate, submitFeedback);
router.get('/', authenticate, authorize('admin'), getAllFeedback);
router.delete('/:id', authenticate, authorize('admin'), deleteFeedback);

module.exports = router;