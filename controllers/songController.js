
// This controller handles song-related actions such as listing, creating, editing, deleting, and playing songs.
// It connects song routes with the Song model operations.

const Song = require('../models/Song');

// This function returns all songs from the database to the client.
// It reads song records and sends them as JSON.

exports.getAllSongs = async (req, res) => {
  const songs = await Song.find();
  res.json(songs);
};


// This function creates a new song record using uploaded audio and posted data.
// It validates artist input and stores the song URL in the database.

exports.createSong = async (req, res) => {
  try {
    if(!req.body.artist){
      delete req.body.artist;
    }
    const song = await Song.create({
      title:req.body.title,
      artist:req.body.artist,
      url:`/audio/${req.file.filename}`
    });
    res.status(201).json(song);
    console.log(`song ${req.body.title} added successfully!`)
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function updates song metadata based on song ID and request body.
// It returns the updated song document.

exports.updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    res.json(song);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function deletes a song by its ID from the database.
// It removes the record and returns a success message.

exports.deleteSong = async (req, res) => {
  try {
    await Song.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function increases the song's play count and per-user play history.
// It records playback each time a song is played.

exports.playSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Not found' });
    await song.incrementPlayCount(req.user.id)
    await song.save();
    res.json({ message: 'PlayCount updated successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};