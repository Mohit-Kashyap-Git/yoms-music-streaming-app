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

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('username email createdAt').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find()
      .populate('owner', 'username email')
      .populate('songs', 'title playCount createdAt updatedAt')
      .sort({ createdAt: -1 });
    res.json(playlists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateFeedbackStatus = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!feedback) return res.status(404).json({ error: 'Feedback not found' });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};