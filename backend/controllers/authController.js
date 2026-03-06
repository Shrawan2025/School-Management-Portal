const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public (conditionally secure for admins)
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Check how many admins exist
    const adminCount = await User.countDocuments({ role: 'admin' });
    
    let assignedRole = 'user'; // Default role

    if (adminCount === 0) {
      // If no admins exist, the first registered user becomes an admin
      assignedRole = 'admin';
    } else {
      // If admins exist, check if the request is trying to register an admin.
      // We will allow anyone to register as a default 'user', 
      // but creating another 'admin' requires an existing admin token.
      
      // Check if an auth header exists
      let token;
      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
          token = req.headers.authorization.split(' ')[1];
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          const reqUser = await User.findById(decoded.id).select('-password');
          
          if (reqUser && reqUser.role === 'admin') {
            // Logged in as admin, allowed to create another admin
            // We read the requested role from the body if provided. Default to admin for backwards compatibility with the specific frontend route if it's the admin register portal.
            assignedRole = req.body.role || 'admin'; 
          }
        } catch (error) {
          // Token failed, we don't throw an error, they just can't register an admin. They will be registered as a normal user.
          console.error("Token override failed in registration: ", error.message);
        }
      }
    }

    const user = await User.create({
      name,
      email,
      password,
      role: assignedRole,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { authUser, registerUser };
