const path = require('path');
const GalleryItem = require('../models/GalleryItem');

// Create gallery item from uploaded file or URL
exports.createGalleryItem = async (req, res) => {
  try {
    const { mediaType, title, mediaURL } = req.body;

    if (!mediaType || !['image', 'video'].includes(mediaType)) {
      return res.status(400).json({ message: 'Invalid media type.' });
    }

    let finalUrl = mediaURL;

    // If a file is uploaded, use its path instead of mediaURL
    if (req.file) {
      finalUrl = `/uploads/${req.file.filename}`;
    }

    if (!finalUrl) {
      return res.status(400).json({ message: 'Media URL or file is required.' });
    }

    const item = await GalleryItem.create({
      mediaType,
      mediaURL: finalUrl,
      title,
    });

    return res.status(201).json({ message: 'Gallery item created successfully.', item });
  } catch (error) {
    console.error('Error creating gallery item:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

// Get all gallery items
exports.getGalleryItems = async (req, res) => {
  try {
    const items = await GalleryItem.find().sort({ uploadedAt: -1 });
    return res.json(items);
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

