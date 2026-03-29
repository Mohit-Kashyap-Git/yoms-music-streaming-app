
// This file defines authentication routes for user signup and login.
// It connects route paths to the authController functions.

const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const multer = require('multer');
const upload = multer();

router.get('/',(req,res)=>{
    res.render('loginSignup')
})

// POST /api/auth/register
router.post('/signup',upload.none(),register);

// // POST /api/auth/login
router.post('/login', login);

module.exports = router;