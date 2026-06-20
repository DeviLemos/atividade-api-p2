const validate = (schema, property = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[property], {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const details = error.details.map((detail) => detail.message);
    return res.status(400).json({ message: 'Validation error', errors: details });
  }

  req[property] = value;
  next();
};

module.exports = validate;
