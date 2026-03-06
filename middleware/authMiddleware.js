const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticate = async (req, res, next) => {
  // allow token via http-only cookie or Authorization header (Bearer)
  const cookieToken = req.cookies && req.cookies.token;
  let token = cookieToken;
  if (!token && req.headers.authorization) {
    const parts = req.headers.authorization.split(' ');
    if (parts[0] === 'Bearer' && parts[1]) {
      token = parts[1];
    }
  }

  if (!token) {
    // for browser requests redirect to login page
    if (req.accepts('html')) return res.redirect('/auth');
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    // token might be expired or invalid
    console.error('auth error', err);
    if (req.accepts('html')) return res.redirect('/auth');
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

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

// exports.authorize = (role) => {
//   return (req, res, next) => {
//     if (req.user.role !== role) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }
//     next();
//   };
// };