const User = require('../models/User');
const Song = require('../models/Song');
const Playlist = require('../models/Playlist');
const Feedback = require('../models/Feedback');
const History = require('../models/History');

exports.getStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const songCount = await Song.countDocuments();
    const playlistCount = await Playlist.countDocuments();
    const recentFeedback = await Feedback.find().sort({ createdAt: -1 }).limit(10);
    const mostPlayed = await Song.find().sort({ playCount: -1 }).limit(5);
    const recentSongs = await Song.find().sort({ createdAt: -1 }).limit(10);
    res.render('adminDashboard',{totalUsers:userCount,totalSongs:songCount,totalPlaylists:playlistCount})
    // res.json({
    //   userCount,
    //   songCount,
    //   playlistCount,
    //   recentFeedback,
    //   mostPlayed,
    //   recentSongs,
    // });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};