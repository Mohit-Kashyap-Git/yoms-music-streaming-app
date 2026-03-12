
const express = require('express')
const expressLayouts = require('express-ejs-layouts')
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser") 

// const bodyParser = require('body-parser');
// const cors = require('cors');


const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const songRoutes = require('./routes/songRoutes');
const playlistRoutes = require('./routes/playlistRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const adminRoutes = require('./routes/adminRoutes');
const updateSongRoute = require('./routes/updateSong');
  
// require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
// app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static('public'));
app.use(cookieParser());

// view engine (optional front-end templating)
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.set("layout", "layouts/main"); // default layout

// register routes    why api/route?
app.use('/', userRoutes);  
app.use('/auth', authRoutes);  
// API endpoints
app.use('/api/songs', songRoutes);
app.use('/api/playlists', playlistRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);
app.use('/update-songs', updateSongRoute);

// admin dashboard route (example data placeholders)
// app.get('/admin', (req, res) => {
//   const data = {
//     totalUsers: 0,
//     totalSongs: 0,
//     totalPlaylists: 0,
//     mostPlayedSongs: [],
//     recentFeedback: [],
//     recentSongs: [],
//   };
//   res.render('adminDashboard', data);
// });

// feedback page
// app.get('/feedback', (req, res) => {
//   // optionally populate past feedbacks
//   res.render('feedback', { submitted: false, feedbacks: [] });
// });

// app.post('/feedback', express.urlencoded({ extended: true }), (req, res) => {
//   // handle submission
//   // save feedback, then render page with history
//   const { type, message } = req.body;
//   // placeholder storage
//   const feedbacks = [{ type, message, date: new Date().toLocaleDateString() }];
//   res.render('feedback', { submitted: true, feedbacks });
// });

// user profile
// app.get('/profile', (req, res) => {
//   const dummyUser = { name: 'User', email: 'user@example.com', joinedDate: '2025-01-01' };
//   const data = {
//     user: dummyUser,
//     playlistsCount: 0,
//     recentlyPlayed: [],
//     mostPlayedSong: { title: 'N/A', plays: 0 },
//     feedbackHistory: []
//   };
//   res.render('userProfile', data);
// });


// connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/music-streaming')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
  

module.exports = app;


