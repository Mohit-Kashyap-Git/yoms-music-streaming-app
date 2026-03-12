const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, enum: ['Error Report', 'Layout Issue', 'Song Request'], required: true },
  message: { type: String, required: true },
  //add a status field to track if feedback is addressed
  status: { type: String, enum: ['Pending', 'Solved','Processing'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Feedback', feedbackSchema);