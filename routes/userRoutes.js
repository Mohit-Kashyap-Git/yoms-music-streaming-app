const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const Playlist = require('../models/Playlist');
const {authenticate,authorize} = require('../middleware/authMiddleware')

// landing/dashboard - show all available songs and user's playlists
router.get('/', authenticate, async (req, res) => {
    try {
        let songs = await Song.find().select('-userPlayCounts -__v');
        // if no songs in database, fall back to scanning public/audio directory
        // if (!songs.length) {
        //     const fs = require('fs');
        //     const path = require('path');
        //     const audioDir = path.join(__dirname, '..', 'public', 'audio');
        //     if (fs.existsSync(audioDir)) {
        //         const files = fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3'));
        //         songs = files.map(f => ({
        //             title: path.basename(f, '.mp3'),
        //             artist: 'Unknown',
        //             url: '/audio/' + f,
        //             // _id: f // use filename as identifier for front‑end when no db
        //         }));
        //         console.log(songs)
        //         await Song.create(songs)
        //     }
        // }
        const playlists = await Playlist.find({ owner: req.user.id }).populate("songs").lean();
        console.log(playlists)
        res.render('dashboard', { songs, playlists});
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

router.get('/profile',authenticate,(req,res)=>{
    res.render('userProfile')
})

router.get('/feedback',authenticate,(req,res)=>{
    res.render('feedback')
})

router.get('/logout', authenticate, (req, res) => {
    // clear the same cookie name used by login
    res.clearCookie('token');
    res.redirect('/auth');
});

module.exports = router;