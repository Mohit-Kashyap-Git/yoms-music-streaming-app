const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.get('/',(req,res)=>{
    res.render('loginSignup')
})

// POST /api/auth/register
router.post('/signup', register);

// // POST /api/auth/login
router.post('/login', login);

module.exports = router;