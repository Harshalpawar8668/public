const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/authMiddleware');

// Public: submit contact form
router.post('/', contactController.createContact);

// Admin: view all contacts
router.get('/', authMiddleware, contactController.getContacts);

module.exports = router;

