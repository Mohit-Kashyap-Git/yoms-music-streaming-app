const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

// only admin can access
router.get('/', authenticate, authorize('admin'), getStats);

module.exports = router;