const Joi = require('joi');

const createClothingBrandSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  country: Joi.string().min(1).max(255).required(),
  category: Joi.string().min(1).max(255).required(),
  foundedYear: Joi.number().integer().min(1000).max(new Date().getFullYear()).required(),
});

const updateClothingBrandSchema = createClothingBrandSchema.fork(
  ['name', 'country', 'category', 'foundedYear'],
  (schema) => schema.optional()
).min(1);

module.exports = {
  createClothingBrandSchema,
  updateClothingBrandSchema,
};
