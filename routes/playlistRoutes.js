
// This file defines playlist API routes for creating, updating, and deleting playlists.
// It connects playlist actions with the playlistController.

const express = require('express');
const router = express.Router();
const multer = require('multer')
const {createPlaylist,updatePlaylist,deletePlaylist,addSongToPlaylist,removeSongFromPlaylist} = require('../controllers/playlistController');
const { authenticate } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/playlistImg')
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`)
  }
})
const upload = multer({ storage })


router.post('/', authenticate,upload.single('imageFile'), createPlaylist);
router.put('/:id', authenticate, updatePlaylist);
router.delete('/:id', authenticate, deletePlaylist);
router.post('/:id/songs', authenticate, addSongToPlaylist);
router.delete('/:id/songs/:songId', authenticate, removeSongFromPlaylist);


module.exports = router;