const Joi = require('joi');

const createMotorcycleSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  brand: Joi.string().min(1).max(255).required(),
  year: Joi.number().integer().min(1885).max(new Date().getFullYear() + 1).required(),
  price: Joi.number().positive().required(),
  engineCapacity: Joi.number().positive().required(),
});

const updateMotorcycleSchema = createMotorcycleSchema.fork(
  ['name', 'brand', 'year', 'price', 'engineCapacity'],
  (schema) => schema.optional()
).min(1);

module.exports = {
  createMotorcycleSchema,
  updateMotorcycleSchema,
};
