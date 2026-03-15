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
    const recentFeedback = await Feedback.find().populate("user").sort({ createdAt: -1 }).limit(8);
    const mostPlayedSongs = await Song.find().sort({ playCount: -1 }).limit(5);
    const recentSongs = await Song.find().sort({ createdAt: -1 }).limit(6);
    res.render('adminDashboard',{totalUsers:userCount,totalSongs:songCount,totalPlaylists:playlistCount,mostPlayedSongs,recentFeedback,recentSongs});
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};