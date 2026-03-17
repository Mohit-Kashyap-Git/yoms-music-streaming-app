const Song = require('../models/Song');

exports.getAllSongs = async (req, res) => {
  const songs = await Song.find();
  res.json(songs);
};

exports.createSong = async (req, res) => {
  try {
    if(!req.body.artist){
      delete req.body.artist;
    }
    console.log(req.body)
    console.log("song file ",req.file)
    const song = await Song.create({
      title:req.body.title,
      artist:req.body.artist,
      url:`/audio/${req.file.filename}`
    });
    res.status(201).json(song);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(song);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteSong = async (req, res) => {
  try {
    await Song.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.playSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Not found' });
    // song.playCount += 1;
    await song.incrementPlayCount(req.user.id)
    await song.save();
    // record in history via middleware/controller, omitted
    res.json({ message: 'Playing', song });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};