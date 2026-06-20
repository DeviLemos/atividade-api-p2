const Car = require('../models/Car');
const asyncHandler = require('../utils/asyncHandler');

const createCar = asyncHandler(async (req, res) => {
  const car = await Car.create(req.body);
  res.status(201).json(car);
});

const getAllCars = asyncHandler(async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

const getCarById = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);

  if (!car) {
    return res.status(404).json({ message: 'Car not found' });
  }

  res.json(car);
});

const updateCar = asyncHandler(async (req, res) => {
  const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!car) {
    return res.status(404).json({ message: 'Car not found' });
  }

  res.json(car);
});

const deleteCar = asyncHandler(async (req, res) => {
  const car = await Car.findByIdAndDelete(req.params.id);

  if (!car) {
    return res.status(404).json({ message: 'Car not found' });
  }

  res.status(204).send();
});

module.exports = {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
};
