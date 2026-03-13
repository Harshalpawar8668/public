const Contact = require('../models/Contact');

// Create a new contact message
exports.createContact = async (req, res) => {
  try {
    const { name, phone, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const contact = await Contact.create({ name, phone, message });
    return res.status(201).json({ message: 'Contact submitted successfully.', contact });
  } catch (error) {
    console.error('Error creating contact:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

// Get all contact messages (admin)
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

