const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const User = require('../models/User');
const Playlist = require('../models/Playlist');
const Feedback = require('../models/Feedback');
const {authenticate,authorize} = require('../middleware/authMiddleware')

// landing/dashboard - show all available songs and user's playlists
router.get('/', authenticate, async (req, res) => {
    try {
        let songs = await Song.find().select('-userPlayCounts -__v -createdAt -playCount -updatedAt');
        //
        const playlists = await Playlist.find({ owner: req.user.id }).populate("songs").lean();
        const user = await User.findById(req.user.id)
        // console.log(playlists)
        res.render('dashboard', { songs, playlists, user:user.username, role:user.role});
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

router.get('/profile', authenticate, async (req, res) => {
    const user = await User.findById(req.user.id);
    const playlists = await Playlist.find({ owner: req.user.id }).populate('songs').lean();
    const playlistsData = playlists.map((p) => p.name);
    const allSongs = await Song.find().select('title artist').lean();
    const mostPlayedSong = await Song.getMostPlayedByUser(req.user.id);
    const recentPlayed = await Song.getRecentPlayedByUser(req.user.id);
    const feedbackHistory = await Feedback.find({ user: req.user.id }).select('type message status').lean();

    res.render('userProfile', { user, playlistsData, playlists, allSongs, mostPlayedSong, recentPlayed, feedbackHistory });
});

// send user previous feedbacks

router.get('/feedback',authenticate,async (req,res)=>{
    
    const feedbacks = await Feedback.find({ user: req.user.id });
    res.render('feedback', { feedbacks });
});

router.get('/logout', authenticate, (req, res) => {
    // clear the same cookie name used by login
    res.clearCookie('token');
    res.redirect('/auth');
});

module.exports = router;