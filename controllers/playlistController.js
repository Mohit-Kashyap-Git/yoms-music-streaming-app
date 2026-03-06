const Playlist = require('../models/Playlist');
const Song = require('../models/Song');

exports.createPlaylist = async (req, res) => {
  try {
    // sanitize song list: only include ids that exist in Song collection
    if (req.body.songs && Array.isArray(req.body.songs)) {
      const valid = await Song.find({ _id: { $in: req.body.songs } }).distinct('_id');
      req.body.songs = valid;
    }

    const playlist = await Playlist.create({
      ...req.body,
      owner: req.user.id,
    });
    res.status(201).json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true }
    );
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletePlaylist = async (req, res) => {
  try {
    await Playlist.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addSongToPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Not found' });
    playlist.songs.push(req.body.songId);
    await playlist.save();
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.removeSongFromPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Not found' });
    playlist.songs = playlist.songs.filter(
      (id) => id.toString() !== req.params.songId
    );
    await playlist.save();
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};