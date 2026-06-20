const request = require('supertest');
const app = require('../src/app');
const { createAdminAndUser } = require('./helpers');

const validCar = {
  name: 'Civic',
  brand: 'Honda',
  year: 2023,
  price: 95000,
  color: 'Black',
};

describe('Cars CRUD', () => {
  let adminToken;
  let userToken;
  let carId;

  beforeEach(async () => {
    const tokens = await createAdminAndUser();
    adminToken = tokens.adminToken;
    userToken = tokens.userToken;

    const createResponse = await request(app)
      .post('/api/cars')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(validCar);

    carId = createResponse.body._id;
  });

  describe('POST /api/cars', () => {
    it('should create a car when authenticated', async () => {
      const response = await request(app)
        .post('/api/cars')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Corolla',
          brand: 'Toyota',
          year: 2022,
          price: 85000,
          color: 'White',
        });

      expect(response.status).toBe(201);
      expect(response.body.name).toBe('Corolla');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/cars')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Invalid' });

      expect(response.status).toBe(400);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).post('/api/cars').send(validCar);

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/cars', () => {
    it('should list all cars', async () => {
      const response = await request(app)
        .get('/api/cars')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(1);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/cars');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/cars/:id', () => {
    it('should get car by id', async () => {
      const response = await request(app)
        .get(`/api/cars/${carId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Civic');
    });

    it('should return 404 for non-existent car', async () => {
      const response = await request(app)
        .get('/api/cars/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .get('/api/cars/invalid-id')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/cars/:id', () => {
    it('should update car', async () => {
      const response = await request(app)
        .put(`/api/cars/${carId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ color: 'Red' });

      expect(response.status).toBe(200);
      expect(response.body.color).toBe('Red');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .put(`/api/cars/${carId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ price: -100 });

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/cars/:id', () => {
    it('should delete car', async () => {
      const response = await request(app)
        .delete(`/api/cars/${carId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(204);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).delete(`/api/cars/${carId}`);

      expect(response.status).toBe(401);
    });
  });
});
