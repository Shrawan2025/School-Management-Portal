const mongoose = require('mongoose');

const noticeSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  author: {
    type: String,
    default: 'Admin',
  },
  isImportant: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true,
});

const Notice = mongoose.model('Notice', noticeSchema);
module.exports = Notice;
