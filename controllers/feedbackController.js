const Feedback = require('../models/Feedback');

exports.submitFeedback = async (req, res) => {
  try {
    console.log(req.body);
    const feedback = await Feedback.create({
      message:req.body.message,
      type:req.body.type,
      user: req.user.id,
    });
    console.log(feedback);
    res.status(201).json(feedback);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllFeedback = async (req, res) => {
  const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  res.json(feedbacks);
};

exports.deleteFeedback = async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};