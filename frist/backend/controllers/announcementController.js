const Announcement = require('../models/Announcement');

// Create a new announcement
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, description, date } = req.body;

    if (!title || !description || !date) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const announcement = await Announcement.create({
      title,
      description,
      date: new Date(date),
    });

    return res.status(201).json({ message: 'Announcement created successfully.', announcement });
  } catch (error) {
    console.error('Error creating announcement:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

// Get all announcements
exports.getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    return res.json(announcements);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

