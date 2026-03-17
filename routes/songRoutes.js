const express = require('express');
const router = express.Router();
const multer = require('multer')
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/audio')
  },
  filename: function (req, file, cb) {
    cb(null, `${req.body.title}.mp3`)
  }
})

const upload = multer({ storage })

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
router.post('/', authenticate, authorize('admin'),upload.single('audioFile'), createSong);
router.put('/:id', authenticate, authorize('admin'), updateSong);
router.delete('/:id', authenticate, authorize('admin'), deleteSong);

// Track play
router.post('/play/:id', authenticate, playSong);

module.exports = router;