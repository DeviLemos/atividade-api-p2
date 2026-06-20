const express = require('express');
const motorcycleController = require('../controllers/motorcycleController');
const authenticate = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const {
  createMotorcycleSchema,
  updateMotorcycleSchema,
} = require('../validations/motorcycleValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Motorcycles
 *   description: Motorcycle management
 */

router.use(authenticate);

/**
 * @swagger
 * /api/motorcycles:
 *   post:
 *     summary: Create a motorcycle
 *     tags: [Motorcycles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, brand, year, price, engineCapacity]
 *             properties:
 *               name:
 *                 type: string
 *               brand:
 *                 type: string
 *               year:
 *                 type: integer
 *               price:
 *                 type: number
 *               engineCapacity:
 *                 type: number
 *     responses:
 *       201:
 *         description: Motorcycle created
 */
router.post('/', validate(createMotorcycleSchema), motorcycleController.createMotorcycle);

/**
 * @swagger
 * /api/motorcycles:
 *   get:
 *     summary: List all motorcycles
 *     tags: [Motorcycles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of motorcycles
 */
router.get('/', motorcycleController.getAllMotorcycles);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   get:
 *     summary: Get motorcycle by ID
 *     tags: [Motorcycles]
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
 *         description: Motorcycle found
 */
router.get('/:id', motorcycleController.getMotorcycleById);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   put:
 *     summary: Update motorcycle
 *     tags: [Motorcycles]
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
 *               brand:
 *                 type: string
 *               year:
 *                 type: integer
 *               price:
 *                 type: number
 *               engineCapacity:
 *                 type: number
 *     responses:
 *       200:
 *         description: Motorcycle updated
 */
router.put('/:id', validate(updateMotorcycleSchema), motorcycleController.updateMotorcycle);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   delete:
 *     summary: Delete motorcycle
 *     tags: [Motorcycles]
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
 *         description: Motorcycle deleted
 */
router.delete('/:id', motorcycleController.deleteMotorcycle);

module.exports = router;
