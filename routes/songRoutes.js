const express = require('express');
const router = express.Router();
const {
  getAllSongs,
  createSong,
  updateSong,
  deleteSong,
  playSong,
} = require('../controllers/songController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

// Public: get list of songs
router.get('/', getAllSongs);

// Protected: admin operations
router.post('/', authenticate, authorize('admin'), createSong);
router.put('/:id', authenticate, authorize('admin'), updateSong);
router.delete('/:id', authenticate, authorize('admin'), deleteSong);

// Track play
router.post('/play/:id', authenticate, playSong);

module.exports = router;