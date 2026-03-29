
// This controller processes feedback submission and admin feedback review operations.
// It stores and returns feedback records in the database.

const Feedback = require('../models/Feedback');


// This function saves feedback from a logged-in user to the database.
// It stores feedback type, message and user reference.

exports.submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create({
      message:req.body.message,
      type:req.body.type,
      user: req.user.id,
    });
    res.status(201).json(feedback);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// This function retrieves all feedback entries for admin review.
// It returns feedback sorted by newest first.

exports.getAllFeedback = async (req, res) => {
  const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  res.json(feedbacks);
};


// This function deletes a feedback entry identified by its ID.
// It removes the feedback document from the database.

exports.deleteFeedback = async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};