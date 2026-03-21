const Playlist = require('../models/Playlist');
const Song = require('../models/Song');


exports.createPlaylist = async (req, res) => {
  try {
    // parse songs input from form data (could be JSON string or array)
    let songs = [];
    if (req.body.songs) {
      if (Array.isArray(req.body.songs)) {
        songs = req.body.songs;
      } else if (typeof req.body.songs === 'string') {
        try {
          songs = JSON.parse(req.body.songs);
        } catch (parseErr) {
          songs = [req.body.songs];
        }
      }
    }

    // sanitize song list: only include ids that exist in Song collection
    if (songs.length) {
      const valid = await Song.find({ _id: { $in: songs } }).distinct('_id');
      songs = valid;
    }

    // file input wins first, url next, default last
    let photo = '/playlistImg/default.jpg';
    if (req.file && req.file.filename) {
      photo = `/playlistImg/${req.file.filename}`;
    } else if (req.body.imageUrl && req.body.imageUrl.trim()) {
      photo = req.body.imageUrl.trim();
    }

    
    const playlist = await Playlist.create({
      name: req.body.name,
      photo,
      songs,
      owner: req.user.id,
    });
    
    console.log('createPlaylist : ', req.body.name);
    
    res.status(201).json({ message: "Playlist created successfully!"});
  } catch (err) {
    console.error('createPlaylist error : ', err.message);
    res.status(400).json({message:"Unable to create playlist"});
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
    const playlist = await Playlist.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!playlist) return res.status(404).json({ message: 'Not found' });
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
    res.json({message:"Song added!"});
  } catch (err) {
    console.log('err msg : ',err.message)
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
    res.json({message:"Song removed!"});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};