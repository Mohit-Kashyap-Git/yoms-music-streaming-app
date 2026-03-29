
// This middleware verifies JWT tokens and loads authenticated user data.
// It protects routes by ensuring the request has a valid logged-in user.

const jwt = require('jsonwebtoken');
const User = require('../models/User');


// This middleware checks the request for a valid JWT cookie and loads the user payload.
// It blocks access if the token is missing or invalid.

exports.authenticate = async (req, res, next) => {

  const cookieToken = req.cookies && req.cookies.token;
  let token = cookieToken;
  if (!token) {
    if (req.accepts('html')) return res.redirect('/auth');
    return res.status(401).json({ message: 'No token provided' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    console.error('auth error', err.message);
    if (req.accepts('html')) return res.redirect('/auth');
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};


// This middleware factory returns a role-checking middleware for admin or user access.
// It ensures the authenticated user has the required role.

exports.authorize = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }
    if (req.user.role !== role) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};
