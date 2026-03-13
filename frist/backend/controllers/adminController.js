const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');

// Initialize a default admin user if not present
exports.ensureDefaultAdmin = async () => {
  try {
    const existing = await AdminUser.findOne({ username: process.env.ADMIN_USERNAME || 'admin' });
    if (existing) return;

    const rawPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    const passwordHash = await bcrypt.hash(rawPassword, 10);

    await AdminUser.create({
      username: process.env.ADMIN_USERNAME || 'admin',
      passwordHash,
    });

    console.log('Default admin user initialized.');
  } catch (error) {
    console.error('Error ensuring default admin:', error);
  }
};

// Admin login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const admin = await AdminUser.findOne({ username });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.json({ token });
  } catch (error) {
    console.error('Error during admin login:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

