const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, default:"Unknown" },
  url: { type: String, required: true },
  // total plays across all users (cached for quick access)
  playCount: { type: Number, default: 0 },
  // breakdown of plays by user so we can query per-user counts
  userPlayCounts: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      count: { type: Number, default: 0 },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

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

module.exports = mongoose.model('Song', songSchema);