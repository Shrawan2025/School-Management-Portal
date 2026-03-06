const Notice = require('../models/Notice');

// @desc    Get all notices
// @route   GET /api/notices
// @access  Public
const getNotices = async (req, res, next) => {
  try {
    const notices = await Notice.find({}).sort({ date: -1 });
    res.json(notices);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single notice
// @route   GET /api/notices/:id
// @access  Public
const getNoticeById = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (notice) {
      res.json(notice);
    } else {
      res.status(404);
      throw new Error('Notice not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a notice
// @route   POST /api/notices
// @access  Private/Admin
const createNotice = async (req, res, next) => {
  try {
    const { title, content, isImportant } = req.body;

    const notice = await Notice.create({
      title,
      content,
      author: req.user.name || 'Admin',
      isImportant
    });

    res.status(201).json(notice);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a notice
// @route   PUT /api/notices/:id
// @access  Private/Admin
const updateNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);

    if (notice) {
      notice.title = req.body.title || notice.title;
      notice.content = req.body.content || notice.content;
      notice.isImportant = req.body.isImportant !== undefined ? req.body.isImportant : notice.isImportant;

      const updatedNotice = await notice.save();
      res.json(updatedNotice);
    } else {
      res.status(404);
      throw new Error('Notice not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
// @access  Private/Admin
const deleteNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);

    if (notice) {
      await notice.deleteOne();
      res.json({ message: 'Notice removed' });
    } else {
      res.status(404);
      throw new Error('Notice not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice,
};
