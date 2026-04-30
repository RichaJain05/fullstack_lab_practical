const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register page
router.get('/register', (req, res) => {
  res.render('register');
});

// Register POST
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword, gender, number } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword || !gender || !number) {
      return res.render('register', { message: 'Please fill in all fields' });
    }

    if (password !== confirmPassword) {
      return res.render('register', { message: 'Passwords do not match' });
    }

    // Check if email already exists
    const userExists = await User.findOne({ email: email });
    if (userExists) {
      return res.render('register', { message: 'Email is already in use' });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      gender,
      number
    });

    await user.save();
    console.log('User registered successfully');
    return res.render('register', { message: 'User registered successfully!' });
  } catch (error) {
    console.log(error);
    res.render('register', { message: 'Error in registration' });
  }
});

// Login page
router.get('/login', (req, res) => {
  res.render('login');
});

// Login POST
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('login', { message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.render('login', { message: 'Email is not registered' });
    }

    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.render('login', { message: 'Email or password is incorrect' });
    }

    // Set session
    req.session.userId = user._id;
    req.session.userName = user.name;
    req.session.userEmail = user.email;

    return res.redirect('/courses');
  } catch (error) {
    console.log(error);
    res.render('login', { message: 'Error in login' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.send('Error logging out');
    }
    return res.redirect('/');
  });
});

module.exports = router;
