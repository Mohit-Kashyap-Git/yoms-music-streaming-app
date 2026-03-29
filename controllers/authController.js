
// This controller handles user registration and login logic.
// It uses bcrypt for password hashing and JWT for session authentication.

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// This function creates a new user account by hashing the password and saving user data.
// It validates input, prevents duplicate email registration, and returns a JSON response.

exports.register = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed });
    res.status(201).json({ message: 'User created', userId: user._id });
  } catch (err) {
    console.log(err.message)
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Email already in use' });
    }
    res.status(400).json({ message: 'Unable to create Account' });
  }
};


// This function logs in a user by checking email and password, then creates a JWT cookie.
// It validates credentials and redirects to the dashboard if successful.

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).render('loginSignup',{ message: 'User not found',type:"error" });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).render('loginSignup',{ message: 'Wrong Password',type:"error" });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '1d',
    });
    // store JWT in a secure httpOnly cookie with sensible options
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    console.log(user.email," logged in");
    res.redirect('/');
  } catch (err) {
    console.log(err.message)
    res.status(500).render('loginSignup',{ message:'Unable to login',type:'error' });
  }
};