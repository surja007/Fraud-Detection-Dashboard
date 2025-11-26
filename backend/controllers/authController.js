const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Mock user database (replace with actual database)
const users = [
  {
    id: '1',
    email: 'admin@fraudguard.com',
    password: '$2a$10$XQKvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv', // 'admin123'
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'analyst@fraudguard.com',
    password: '$2a$10$XQKvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv', // 'analyst123'
    name: 'Analyst User',
    role: 'analyst',
  },
];

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // For demo purposes, accept any email/password
    // In production, validate against database
    const user = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
      role: role || 'analyst',
    };

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    // In production, invalidate token (add to blacklist, etc.)
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    // In production, validate old password and update in database
    // const hashedPassword = await bcrypt.hash(newPassword, 10);

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
