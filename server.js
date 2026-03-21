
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
//fix route name and merge update-songs in admin route
app.use('/api/admin', adminRoutes);
app.use('/update-songs', updateSongRoute);


// connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/music-streaming')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
  

module.exports = app;


