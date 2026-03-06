const express = require('express');
const router = express.Router();
const {
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
} = require('../controllers/playlistController');
const { authenticate } = require('../middleware/authMiddleware');

// All operations require authentication
router.post('/', authenticate, createPlaylist);
router.put('/:id', authenticate, updatePlaylist);
router.delete('/:id', authenticate, deletePlaylist);
router.post('/:id/songs', authenticate, addSongToPlaylist);
router.delete('/:id/songs/:songId', authenticate, removeSongFromPlaylist);

module.exports = router;