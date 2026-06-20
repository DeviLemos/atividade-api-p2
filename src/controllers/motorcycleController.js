const Motorcycle = require('../models/Motorcycle');
const asyncHandler = require('../utils/asyncHandler');

const createMotorcycle = asyncHandler(async (req, res) => {
  const motorcycle = await Motorcycle.create(req.body);
  res.status(201).json(motorcycle);
});

const getAllMotorcycles = asyncHandler(async (req, res) => {
  const motorcycles = await Motorcycle.find();
  res.json(motorcycles);
});

const getMotorcycleById = asyncHandler(async (req, res) => {
  const motorcycle = await Motorcycle.findById(req.params.id);

  if (!motorcycle) {
    return res.status(404).json({ message: 'Motorcycle not found' });
  }

  res.json(motorcycle);
});

const updateMotorcycle = asyncHandler(async (req, res) => {
  const motorcycle = await Motorcycle.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!motorcycle) {
    return res.status(404).json({ message: 'Motorcycle not found' });
  }

  res.json(motorcycle);
});

const deleteMotorcycle = asyncHandler(async (req, res) => {
  const motorcycle = await Motorcycle.findByIdAndDelete(req.params.id);

  if (!motorcycle) {
    return res.status(404).json({ message: 'Motorcycle not found' });
  }

  res.status(204).send();
});

module.exports = {
  createMotorcycle,
  getAllMotorcycles,
  getMotorcycleById,
  updateMotorcycle,
  deleteMotorcycle,
};
