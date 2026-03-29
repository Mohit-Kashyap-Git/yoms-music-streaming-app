
// This controller provides administrative data and management functions for the dashboard.
// It gathers statistics and returns user, song, playlist, and feedback records.

const User = require('../models/User');
const Song = require('../models/Song');
const Playlist = require('../models/Playlist');
const Feedback = require('../models/Feedback');


// This function collects dashboard statistics for admin view.
// It counts users, songs, playlists, and retrieves recent feedback and songs.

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


// This function retrieves a list of all registered users for admin review.
// It returns user names, emails, and registration dates.

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('username email createdAt').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// This function returns all playlists with owner and song details.
// It is used by the admin to inspect playlist data.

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


// This function returns all songs for admin viewing and management.
// It sends song records ordered by creation time.

exports.getSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// This function updates the status of a feedback item for admin follow-up.
// It changes the feedback record and returns the updated object.

exports.updateFeedbackStatus = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { returnDocument: 'after' }
    );
    if (!feedback) return res.status(404).json({ error: 'Feedback not found' });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};