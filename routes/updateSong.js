express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');
// if no songs in database, fall back to scanning public/audio directory
const Song = require('../models/Song');

// route to update song metadata (admin only)
router.get('/',authenticate, authorize('admin'), async (req, res) => {
    try {
        let songs = await Song.find({});
        if (!songs.length) {
            const fs = require('fs');
            const path = require('path');
            const audioDir = path.join(__dirname, '..', 'public', 'audio');
            if (fs.existsSync(audioDir)) {
                const files = fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3'));
                songs = files.map(f => ({
                    title: path.basename(f, '.mp3'),
                    artist: 'Unknown',
                    url: '/audio/' + f,
                    // _id: f // use filename as identifier for front‑end when no db
                }));
                console.log(songs)
                await Song.create(songs)
                res.json({ message: 'Songs loaded from audio directory', songs });
            }
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;