const Teacher = require('../models/Teacher');

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Public
const getTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.find({});
    res.json(teachers);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single teacher
// @route   GET /api/teachers/:id
// @access  Public
const getTeacherById = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (teacher) {
      res.json(teacher);
    } else {
      res.status(404);
      throw new Error('Teacher not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a teacher
// @route   POST /api/teachers
// @access  Private/Admin
const createTeacher = async (req, res, next) => {
  try {
    const { name, subject, qualification, experience, email, contactNumber, photoUrl } = req.body;

    const teacher = await Teacher.create({
      name,
      subject,
      qualification,
      experience,
      email,
      contactNumber,
      photoUrl
    });

    res.status(201).json(teacher);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a teacher
// @route   PUT /api/teachers/:id
// @access  Private/Admin
const updateTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (teacher) {
      teacher.name = req.body.name || teacher.name;
      teacher.subject = req.body.subject || teacher.subject;
      teacher.qualification = req.body.qualification || teacher.qualification;
      teacher.experience = req.body.experience || teacher.experience;
      teacher.email = req.body.email || teacher.email;
      teacher.contactNumber = req.body.contactNumber || teacher.contactNumber;
      teacher.photoUrl = req.body.photoUrl || teacher.photoUrl;

      const updatedTeacher = await teacher.save();
      res.json(updatedTeacher);
    } else {
      res.status(404);
      throw new Error('Teacher not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a teacher
// @route   DELETE /api/teachers/:id
// @access  Private/Admin
const deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (teacher) {
      await teacher.deleteOne();
      res.json({ message: 'Teacher removed' });
    } else {
      res.status(404);
      throw new Error('Teacher not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};
