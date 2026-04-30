const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Middleware to check if user is logged in
const isLoggedIn = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};

// GET all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    const userName = req.session.userName || null;
    res.render('courses', { courses, userName });
  } catch (error) {
    console.log(error);
    res.render('courses', { courses: [], message: 'Error fetching courses' });
  }
});

// GET new course form
router.get('/new', isLoggedIn, (req, res) => {
  res.render('courseNew', { userName: req.session.userName });
});

// POST new course
router.post('/', isLoggedIn, async (req, res) => {
  try {
    const { courseName, price, image, duration, courseStartDate } = req.body;

    // Validation
    if (!courseName || !price || !image || !duration || !courseStartDate) {
      return res.render('courseNew', { 
        message: 'Please fill in all fields',
        userName: req.session.userName
      });
    }

    // Check if course name already exists
    const courseExists = await Course.findOne({ courseName: courseName });
    if (courseExists) {
      return res.render('courseNew', { 
        message: 'Course name already exists',
        userName: req.session.userName
      });
    }

    const course = new Course({
      courseName,
      price,
      image,
      duration,
      courseStartDate,
      createdBy: req.session.userId
    });

    await course.save();
    return res.redirect('/courses');
  } catch (error) {
    console.log(error);
    res.render('courseNew', { 
      message: 'Error creating course',
      userName: req.session.userName
    });
  }
});

// GET single course
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.render('courseShow', { 
        message: 'Course not found',
        userName: req.session.userName
      });
    }
    res.render('courseShow', { course, userName: req.session.userName });
  } catch (error) {
    console.log(error);
    res.render('courseShow', { 
      message: 'Error fetching course',
      userName: req.session.userName
    });
  }
});

// GET edit course form
router.get('/:id/edit', isLoggedIn, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.render('courseEdit', { 
        message: 'Course not found',
        userName: req.session.userName
      });
    }
    res.render('courseEdit', { course, userName: req.session.userName });
  } catch (error) {
    console.log(error);
    res.render('courseEdit', { 
      message: 'Error fetching course',
      userName: req.session.userName
    });
  }
});

// PUT update course
router.post('/:id/edit', isLoggedIn, async (req, res) => {
  try {
    const { price, image, duration, courseStartDate } = req.body;

    // Validation
    if (!price || !image || !duration || !courseStartDate) {
      const course = await Course.findById(req.params.id);
      return res.render('courseEdit', { 
        course,
        message: 'Please fill in all fields',
        userName: req.session.userName
      });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      {
        price,
        image,
        duration,
        courseStartDate
      },
      { new: true }
    );

    if (!course) {
      return res.render('courseEdit', { 
        message: 'Course not found',
        userName: req.session.userName
      });
    }

    return res.redirect(`/courses/${course._id}`);
  } catch (error) {
    console.log(error);
    res.render('courseEdit', { 
      message: 'Error updating course',
      userName: req.session.userName
    });
  }
});

// DELETE course
router.get('/:id/delete', isLoggedIn, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.render('courses', { 
        message: 'Course not found',
        courses: await Course.find(),
        userName: req.session.userName
      });
    }
    return res.redirect('/courses');
  } catch (error) {
    console.log(error);
    const courses = await Course.find();
    res.render('courses', { 
      courses,
      message: 'Error deleting course',
      userName: req.session.userName
    });
  }
});

module.exports = router;
