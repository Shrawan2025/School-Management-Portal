const Student = require('../models/Student');

// @desc    Get all students
// @route   GET /api/students
// @access  Public
const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Public
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      res.json(student);
    } else {
      res.status(404);
      throw new Error('Student not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a student
// @route   POST /api/students
// @access  Private/Admin
const createStudent = async (req, res, next) => {
  try {
    const { name, rollNumber, className, section, parentName, contactNumber, address, dob } = req.body;

    const studentExists = await Student.findOne({ rollNumber });

    if (studentExists) {
      res.status(400);
      throw new Error('Student with this roll number already exists');
    }

    const student = await Student.create({
      name,
      rollNumber,
      className,
      section,
      parentName,
      contactNumber,
      address,
      dob
    });

    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Private/Admin
const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.name = req.body.name || student.name;
      student.rollNumber = req.body.rollNumber || student.rollNumber;
      student.className = req.body.className || student.className;
      student.section = req.body.section || student.section;
      student.parentName = req.body.parentName || student.parentName;
      student.contactNumber = req.body.contactNumber || student.contactNumber;
      student.address = req.body.address || student.address;
      student.dob = req.body.dob || student.dob;

      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404);
      throw new Error('Student not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Private/Admin
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      await student.deleteOne();
      res.json({ message: 'Student removed' });
    } else {
      res.status(404);
      throw new Error('Student not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
