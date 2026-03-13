const mongoose = require('mongoose');

const galleryItemSchema = new mongoose.Schema(
  {
    mediaType: {
      type: String,
      enum: ['image', 'video'],
      required: true,
    },
    mediaURL: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: { createdAt: 'uploadedAt', updatedAt: false },
  }
);

module.exports = mongoose.model('GalleryItem', galleryItemSchema);

