const request = require('supertest');
const app = require('../src/app');
const { createAdminAndUser } = require('./helpers');

const validMotorcycle = {
  name: 'CB500',
  brand: 'Honda',
  year: 2023,
  price: 35000,
  engineCapacity: 500,
};

describe('Motorcycles CRUD', () => {
  let adminToken;
  let userToken;
  let motorcycleId;

  beforeEach(async () => {
    const tokens = await createAdminAndUser();
    adminToken = tokens.adminToken;
    userToken = tokens.userToken;

    const createResponse = await request(app)
      .post('/api/motorcycles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(validMotorcycle);

    motorcycleId = createResponse.body._id;
  });

  describe('POST /api/motorcycles', () => {
    it('should create a motorcycle when authenticated', async () => {
      const response = await request(app)
        .post('/api/motorcycles')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'MT-07',
          brand: 'Yamaha',
          year: 2022,
          price: 42000,
          engineCapacity: 689,
        });

      expect(response.status).toBe(201);
      expect(response.body.name).toBe('MT-07');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/motorcycles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Invalid' });

      expect(response.status).toBe(400);
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .post('/api/motorcycles')
        .send(validMotorcycle);

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/motorcycles', () => {
    it('should list all motorcycles', async () => {
      const response = await request(app)
        .get('/api/motorcycles')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(1);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/motorcycles');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/motorcycles/:id', () => {
    it('should get motorcycle by id', async () => {
      const response = await request(app)
        .get(`/api/motorcycles/${motorcycleId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('CB500');
    });

    it('should return 404 for non-existent motorcycle', async () => {
      const response = await request(app)
        .get('/api/motorcycles/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .get('/api/motorcycles/invalid-id')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/motorcycles/:id', () => {
    it('should update motorcycle', async () => {
      const response = await request(app)
        .put(`/api/motorcycles/${motorcycleId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ price: 36000 });

      expect(response.status).toBe(200);
      expect(response.body.price).toBe(36000);
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .put(`/api/motorcycles/${motorcycleId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ engineCapacity: -50 });

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/motorcycles/:id', () => {
    it('should delete motorcycle', async () => {
      const response = await request(app)
        .delete(`/api/motorcycles/${motorcycleId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(204);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).delete(`/api/motorcycles/${motorcycleId}`);

      expect(response.status).toBe(401);
    });
  });
});
