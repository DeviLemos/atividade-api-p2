const ClothingBrand = require('../models/ClothingBrand');
const asyncHandler = require('../utils/asyncHandler');

const createClothingBrand = asyncHandler(async (req, res) => {
  const clothingBrand = await ClothingBrand.create(req.body);
  res.status(201).json(clothingBrand);
});

const getAllClothingBrands = asyncHandler(async (req, res) => {
  const clothingBrands = await ClothingBrand.find();
  res.json(clothingBrands);
});

const getClothingBrandById = asyncHandler(async (req, res) => {
  const clothingBrand = await ClothingBrand.findById(req.params.id);

  if (!clothingBrand) {
    return res.status(404).json({ message: 'Clothing brand not found' });
  }

  res.json(clothingBrand);
});

const updateClothingBrand = asyncHandler(async (req, res) => {
  const clothingBrand = await ClothingBrand.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!clothingBrand) {
    return res.status(404).json({ message: 'Clothing brand not found' });
  }

  res.json(clothingBrand);
});

const deleteClothingBrand = asyncHandler(async (req, res) => {
  const clothingBrand = await ClothingBrand.findByIdAndDelete(req.params.id);

  if (!clothingBrand) {
    return res.status(404).json({ message: 'Clothing brand not found' });
  }

  res.status(204).send();
});

module.exports = {
  createClothingBrand,
  getAllClothingBrands,
  getClothingBrandById,
  updateClothingBrand,
  deleteClothingBrand,
};
