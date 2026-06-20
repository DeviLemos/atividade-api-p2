const express = require('express');
const clothingBrandController = require('../controllers/clothingBrandController');
const authenticate = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const {
  createClothingBrandSchema,
  updateClothingBrandSchema,
} = require('../validations/clothingBrandValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: ClothingBrands
 *   description: Clothing brand management
 */

router.use(authenticate);

/**
 * @swagger
 * /api/clothing-brands:
 *   post:
 *     summary: Create a clothing brand
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, country, category, foundedYear]
 *             properties:
 *               name:
 *                 type: string
 *               country:
 *                 type: string
 *               category:
 *                 type: string
 *               foundedYear:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Clothing brand created
 */
router.post('/', validate(createClothingBrandSchema), clothingBrandController.createClothingBrand);

/**
 * @swagger
 * /api/clothing-brands:
 *   get:
 *     summary: List all clothing brands
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of clothing brands
 */
router.get('/', clothingBrandController.getAllClothingBrands);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   get:
 *     summary: Get clothing brand by ID
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Clothing brand found
 */
router.get('/:id', clothingBrandController.getClothingBrandById);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   put:
 *     summary: Update clothing brand
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               country:
 *                 type: string
 *               category:
 *                 type: string
 *               foundedYear:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Clothing brand updated
 */
router.put('/:id', validate(updateClothingBrandSchema), clothingBrandController.updateClothingBrand);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   delete:
 *     summary: Delete clothing brand
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Clothing brand deleted
 */
router.delete('/:id', clothingBrandController.deleteClothingBrand);

module.exports = router;
