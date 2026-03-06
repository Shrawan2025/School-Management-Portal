const mongoose = require('mongoose');

const gallerySchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  }
}, {
  timestamps: true,
});

const Gallery = mongoose.model('Gallery', gallerySchema);
module.exports = Gallery;
