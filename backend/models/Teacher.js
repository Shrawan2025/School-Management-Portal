const mongoose = require('mongoose');

const teacherSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  qualification: {
    type: String,
  },
  experience: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
  },
  contactNumber: {
    type: String,
  },
  photoUrl: {
    type: String,
    default: '/uploads/default-teacher.png',
  }
}, {
  timestamps: true,
});

const Teacher = mongoose.model('Teacher', teacherSchema);
module.exports = Teacher;
