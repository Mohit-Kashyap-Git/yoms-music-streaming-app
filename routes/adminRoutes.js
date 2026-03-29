
// This file defines admin-only routes for dashboard and management pages.
// It links admin requests to the adminController functions.

const express = require('express');
const router = express.Router();
const { getStats, getUsers, getPlaylists, getSongs, updateFeedbackStatus } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

// only admin can access
router.get('/', authenticate, authorize('admin'), getStats);
router.get('/users', authenticate, authorize('admin'), getUsers);
router.get('/playlists', authenticate, authorize('admin'), getPlaylists);
router.get('/songs', authenticate, authorize('admin'), getSongs);
router.put('/feedback/:id/status', authenticate, authorize('admin'), updateFeedbackStatus);

module.exports = router;