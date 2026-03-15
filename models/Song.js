const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, default: "Unknown" },
  url: { type: String, required: true },
  // total plays across all users (cached for quick access)
  playCount: { type: Number, default: 0 },
  // breakdown of plays by user so we can query per-user counts
  userPlayCounts: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      count: { type: Number, default: 0 },
      //add update timestamp for specific user play count record
      updatedAt: { type: Date, default: Date.now }
    },
  ],
},
  {
    timestamps: true, // adds createdAt and updatedAt fields
  }
);


//checkout this later use???
// virtual to compute the total play count from per‑user records (falls back to playCount if empty)
songSchema.virtual('totalPlayCount').get(function () {
  if (this.userPlayCounts && this.userPlayCounts.length) {
    return this.userPlayCounts.reduce((sum, rec) => sum + rec.count, 0);
  }
  return this.playCount;
});


// instance method to increment play counts for a given user
songSchema.methods.incrementPlayCount = async function (userId) {
  // increment the cached total count
  this.playCount = (this.playCount || 0) + 1;

  // find or create the entry for the user
  const existing = this.userPlayCounts.find((p) => p.user.equals(userId));
  if (existing) {
    existing.count += 1;
  } else {
    this.userPlayCounts.push({ user: userId, count: 1 });
  }

  return this.save();
};

// instance method to get a specific user's play count (zero if none)
songSchema.methods.getUserPlayCount = function (userId) {
  const record = this.userPlayCounts.find((p) => p.user.equals(userId));
  return record ? record.count : 0;
};

// static method to find the most played song by a user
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

//method to find 5 recent played songs by a user send only song title
//update below method to sort by updatedAt field of userPlayCounts and return only song title
songSchema.statics.getRecentPlayedByUser = async function (userId) {
  const songs = await this.find({ 'userPlayCounts.user': userId })
    .sort({ 'userPlayCounts.updatedAt': -1 })
    .limit(5);
  return songs.map(song => song.title);
};

module.exports = mongoose.model('Song', songSchema);