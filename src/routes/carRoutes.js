const express = require('express');
const carController = require('../controllers/carController');
const authenticate = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const { createCarSchema, updateCarSchema } = require('../validations/carValidation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cars
 *   description: Car management
 */

router.use(authenticate);

/**
 * @swagger
 * /api/cars:
 *   post:
 *     summary: Create a car
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, brand, year, price, color]
 *             properties:
 *               name:
 *                 type: string
 *               brand:
 *                 type: string
 *               year:
 *                 type: integer
 *               price:
 *                 type: number
 *               color:
 *                 type: string
 *     responses:
 *       201:
 *         description: Car created
 *       400:
 *         description: Validation error
 */
router.post('/', validate(createCarSchema), carController.createCar);

/**
 * @swagger
 * /api/cars:
 *   get:
 *     summary: List all cars
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of cars
 */
router.get('/', carController.getAllCars);

/**
 * @swagger
 * /api/cars/{id}:
 *   get:
 *     summary: Get car by ID
 *     tags: [Cars]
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
 *         description: Car found
 *       404:
 *         description: Car not found
 */
router.get('/:id', carController.getCarById);

/**
 * @swagger
 * /api/cars/{id}:
 *   put:
 *     summary: Update car
 *     tags: [Cars]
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
 *               color:
 *                 type: string
 *     responses:
 *       200:
 *         description: Car updated
 */
router.put('/:id', validate(updateCarSchema), carController.updateCar);

/**
 * @swagger
 * /api/cars/{id}:
 *   delete:
 *     summary: Delete car
 *     tags: [Cars]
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
 *         description: Car deleted
 */
router.delete('/:id', carController.deleteCar);

module.exports = router;
