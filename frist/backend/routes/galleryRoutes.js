const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const authMiddleware = require('../middleware/authMiddleware');

// Configure multer storage for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const safeName = file.originalname.replace(/\s+/g, '-').toLowerCase();
    cb(null, `${timestamp}-${safeName}${ext}`);
  },
});

const upload = multer({ storage });

// Public: get gallery items
router.get('/', galleryController.getGalleryItems);

// Admin: create gallery item (optional file upload)
router.post(
  '/',
  authMiddleware,
  upload.single('mediaFile'),
  galleryController.createGalleryItem
);

module.exports = router;

