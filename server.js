
// This is the main server file for the Online Music Streaming & Playlist Management System.
// It configures Express, middleware, view engine, routes, and MongoDB connection.

const express = require('express')
const expressLayouts = require('express-ejs-layouts')
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser") 

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const songRoutes = require('./routes/songRoutes');
const playlistRoutes = require('./routes/playlistRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const adminRoutes = require('./routes/adminRoutes');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static('public'));
app.use(cookieParser());
app.use(expressLayouts);

// view engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.set("layout", "layouts/main");


app.use('/', userRoutes);  
app.use('/auth', authRoutes);  
app.use('/api/songs', songRoutes);
app.use('/api/playlists', playlistRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);


mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/music-streaming')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
  

module.exports = app;


