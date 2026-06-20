const Joi = require('joi');

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(255),
  email: Joi.string().email(),
  password: Joi.string().min(6).max(128),
  role: Joi.string().valid('user', 'admin'),
}).min(1);

module.exports = {
  updateUserSchema,
};
