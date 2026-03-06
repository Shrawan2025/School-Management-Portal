const Admission = require('../models/Admission');

// @desc    Submit new admission inquiry
// @route   POST /api/admissions
// @access  Public
const submitAdmission = async (req, res, next) => {
  try {
    const { studentName, parentName, email, phone, className, message } = req.body;

    const admission = await Admission.create({
      studentName,
      parentName,
      email,
      phone,
      className,
      message,
    });

    res.status(201).json({ message: 'Admission inquiry submitted successfully', admission });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all admission inquiries
// @route   GET /api/admissions
// @access  Private/Admin
const getAdmissions = async (req, res, next) => {
  try {
    const admissions = await Admission.find({}).sort({ createdAt: -1 });
    res.json(admissions);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete admission inquiry
// @route   DELETE /api/admissions/:id
// @access  Private/Admin
const deleteAdmission = async (req, res, next) => {
  try {
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      res.status(404);
      throw new Error('Admission inquiry not found');
    }

    await admission.deleteOne();
    res.json({ message: 'Admission inquiry removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Update admission inquiry
// @route   PUT /api/admissions/:id
// @access  Private/Admin
const updateAdmission = async (req, res, next) => {
  try {
    const admission = await Admission.findById(req.params.id);

    if (admission) {
      admission.studentName = req.body.studentName || admission.studentName;
      admission.parentName = req.body.parentName || admission.parentName;
      admission.email = req.body.email || admission.email;
      admission.phone = req.body.phone || admission.phone;
      admission.className = req.body.className || admission.className;
      admission.message = req.body.message !== undefined ? req.body.message : admission.message;

      const updatedAdmission = await admission.save();
      res.json(updatedAdmission);
    } else {
      res.status(404);
      throw new Error('Admission inquiry not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitAdmission,
  getAdmissions,
  updateAdmission,
  deleteAdmission,
};
