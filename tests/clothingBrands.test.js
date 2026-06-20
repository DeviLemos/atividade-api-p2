const request = require('supertest');
const app = require('../src/app');
const { createAdminAndUser } = require('./helpers');

const validBrand = {
  name: 'Nike',
  country: 'USA',
  category: 'Sportswear',
  foundedYear: 1964,
};

describe('Clothing Brands CRUD', () => {
  let adminToken;
  let userToken;
  let brandId;

  beforeEach(async () => {
    const tokens = await createAdminAndUser();
    adminToken = tokens.adminToken;
    userToken = tokens.userToken;

    const createResponse = await request(app)
      .post('/api/clothing-brands')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(validBrand);

    brandId = createResponse.body._id;
  });

  describe('POST /api/clothing-brands', () => {
    it('should create a clothing brand when authenticated', async () => {
      const response = await request(app)
        .post('/api/clothing-brands')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Adidas',
          country: 'Germany',
          category: 'Sportswear',
          foundedYear: 1949,
        });

      expect(response.status).toBe(201);
      expect(response.body.name).toBe('Adidas');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/clothing-brands')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Invalid' });

      expect(response.status).toBe(400);
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .post('/api/clothing-brands')
        .send(validBrand);

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/clothing-brands', () => {
    it('should list all clothing brands', async () => {
      const response = await request(app)
        .get('/api/clothing-brands')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(1);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/clothing-brands');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/clothing-brands/:id', () => {
    it('should get clothing brand by id', async () => {
      const response = await request(app)
        .get(`/api/clothing-brands/${brandId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Nike');
    });

    it('should return 404 for non-existent brand', async () => {
      const response = await request(app)
        .get('/api/clothing-brands/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .get('/api/clothing-brands/invalid-id')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/clothing-brands/:id', () => {
    it('should update clothing brand', async () => {
      const response = await request(app)
        .put(`/api/clothing-brands/${brandId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ country: 'United States' });

      expect(response.status).toBe(200);
      expect(response.body.country).toBe('United States');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .put(`/api/clothing-brands/${brandId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ foundedYear: 99999 });

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/clothing-brands/:id', () => {
    it('should delete clothing brand', async () => {
      const response = await request(app)
        .delete(`/api/clothing-brands/${brandId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(204);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).delete(`/api/clothing-brands/${brandId}`);

      expect(response.status).toBe(401);
    });
  });
});
