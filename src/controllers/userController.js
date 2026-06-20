const bcrypt = require('bcryptjs');
const User = require('../models/User');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll();
  res.json(users.map((user) => user.toSafeJSON()));
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user.toSafeJSON());
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, email, password, role } = req.body;

  if (email && email !== user.email) {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    user.email = email;
  }

  if (name) user.name = name;
  if (role) user.role = role;
  if (password) {
    user.passwordHash = await bcrypt.hash(password, env.bcryptSaltRounds);
  }

  await user.save();
  res.json(user.toSafeJSON());
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  await user.destroy();
  res.status(204).send();
});

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
