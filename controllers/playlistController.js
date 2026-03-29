
// This controller manages playlist creation, update, deletion, and song assignment.
// It handles playlist business logic using Playlist and Song models.

const Playlist = require('../models/Playlist');
const Song = require('../models/Song');



// This function creates a new playlist for the authenticated user.
// It validates selected songs and saves playlist details with an optional cover image.

exports.createPlaylist = async (req, res) => {
  try {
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

    if (songs.length) {
      const valid = await Song.find({ _id: { $in: songs } }).distinct('_id');
      songs = valid;
    }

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
    console.log(`Playlist created : ${req.body.name}`);
    res.status(201).json({ message: "Playlist created successfully!"});
  } catch (err) {
    console.error('createPlaylist error : ', err.message);
    res.status(400).json({message:"Unable to create playlist"});
  }
};


// This function updates a playlist owned by the authenticated user.
// It applies request body changes and returns the updated playlist.

exports.updatePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { returnDocument: 'after' }
    );
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function deletes a playlist that belongs to the authenticated user.
// It removes the playlist document and returns a delete confirmation.

exports.deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!playlist) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function adds a selected song to a playlist by its ID.
// It updates the playlist songs array and saves the record.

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


// This function removes a song from a playlist by song ID.
// It filters the playlist songs array and saves the updated playlist.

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