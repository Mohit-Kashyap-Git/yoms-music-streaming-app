
// This Mongoose model defines the Feedback schema for user reports.
// It stores feedback type, message, user reference, and status.

const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, enum: ['Error Report', 'Layout Issue', 'Song Request'], required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Solved','Processing'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Feedback', feedbackSchema);