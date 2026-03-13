const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');
const authMiddleware = require('../middleware/authMiddleware');

// Public: get announcements
router.get('/', announcementController.getAnnouncements);

// Admin: create announcement
router.post('/', authMiddleware, announcementController.createAnnouncement);

module.exports = router;

