const express = require('express');
const router = express.Router();
const { 
  getTeachers, 
  getTeacherById, 
  createTeacher, 
  updateTeacher, 
  deleteTeacher 
} = require('../controllers/teacherController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getTeachers).post(protect, admin, createTeacher);
router.route('/:id').get(getTeacherById).put(protect, admin, updateTeacher).delete(protect, admin, deleteTeacher);

module.exports = router;
