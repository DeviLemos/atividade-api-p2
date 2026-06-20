const Joi = require('joi');

const createCarSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  brand: Joi.string().min(1).max(255).required(),
  year: Joi.number().integer().min(1886).max(new Date().getFullYear() + 1).required(),
  price: Joi.number().positive().required(),
  color: Joi.string().min(1).max(100).required(),
});

const updateCarSchema = createCarSchema.fork(
  ['name', 'brand', 'year', 'price', 'color'],
  (schema) => schema.optional()
).min(1);

module.exports = {
  createCarSchema,
  updateCarSchema,
};
