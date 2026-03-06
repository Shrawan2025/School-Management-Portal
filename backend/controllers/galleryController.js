const Gallery = require('../models/Gallery');

// @desc    Get all gallery items
// @route   GET /api/gallery
// @access  Public
const getGalleryItems = async (req, res, next) => {
  try {
    const galleryItems = await Gallery.find({}).sort({ uploadDate: -1 });
    res.json(galleryItems);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single gallery item
// @route   GET /api/gallery/:id
// @access  Public
const getGalleryItemById = async (req, res, next) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);
    if (galleryItem) {
      res.json(galleryItem);
    } else {
      res.status(404);
      throw new Error('Gallery item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a gallery item
// @route   POST /api/gallery
// @access  Private/Admin
const createGalleryItem = async (req, res, next) => {
  try {
    const { title, description, imageUrl } = req.body;

    const galleryItem = await Gallery.create({
      title,
      description,
      imageUrl
    });

    res.status(201).json(galleryItem);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a gallery item
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = async (req, res, next) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);

    if (galleryItem) {
      await galleryItem.deleteOne();
      res.json({ message: 'Gallery item removed' });
    } else {
      res.status(404);
      throw new Error('Gallery item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a gallery item
// @route   PUT /api/gallery/:id
// @access  Private/Admin
const updateGalleryItem = async (req, res, next) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);

    if (galleryItem) {
      galleryItem.title = req.body.title || galleryItem.title;
      galleryItem.description = req.body.description !== undefined ? req.body.description : galleryItem.description;
      
      // Update image only if a new one is provided
      if (req.body.imageUrl) {
        galleryItem.imageUrl = req.body.imageUrl;
      }

      const updatedGalleryItem = await galleryItem.save();
      res.json(updatedGalleryItem);
    } else {
      res.status(404);
      throw new Error('Gallery item not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};
