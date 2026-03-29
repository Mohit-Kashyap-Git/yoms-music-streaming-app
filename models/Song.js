
// This Mongoose model defines the Song schema and playback metadata.
// It stores song details, URL, play counts, and per-user play history.

const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, default: "Unknown" },
  url: { type: String, required: true },
  playCount: { type: Number, default: 0 },
  userPlayCounts: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      count: { type: Number, default: 0 },
      updatedAt: { type: Date, default: Date.now }
    },
  ],
},
  {
    timestamps: true, 
  }
);


songSchema.methods.incrementPlayCount = async function (userId) {
  this.playCount = (this.playCount || 0) + 1;
  const existing = this.userPlayCounts.find((p) => p.user.equals(userId));
  if (existing) {
    existing.count += 1;
  } else {
    this.userPlayCounts.push({ user: userId, count: 1 });
  }
  return this.save();
};



songSchema.statics.getMostPlayedByUser = async function (userId) {
  try {
    const songs = await this.find({ 'userPlayCounts.user': userId })
      .sort({ 'userPlayCounts.count': -1 })
      .limit(1);
    const userRecord = songs[0].userPlayCounts.find((p) => p.user.equals(userId));
    return songs.length > 0 ? { "title": songs[0].title, "count": userRecord.count } : null;
  } catch (err) {
    console.error('Error fetching most played song (no song played yet):', err.message);
    return null;
  }
};


songSchema.statics.getRecentPlayedByUser = async function (userId) {
  const songs = await this.find({ 'userPlayCounts.user': userId })
    .sort({ 'userPlayCounts.updatedAt': -1 })
    .limit(5);
  return songs.map(song => song.title);
};

module.exports = mongoose.model('Song', songSchema);