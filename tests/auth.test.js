const request = require('supertest');
const app = require('../src/app');
const { registerUser, loginUser } = require('./helpers');

describe('Health', () => {
  it('GET /health should return API status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'ok',
      message: 'API is running',
    });
  });
});

describe('Auth', () => {
  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const response = await registerUser({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        name: 'Test User',
        email: 'test@example.com',
        role: 'user',
      });
      expect(response.body.passwordHash).toBeUndefined();
      expect(response.body.id).toBeDefined();
    });

    it('should register user with admin role', async () => {
      const response = await registerUser({
        name: 'Admin',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
      });

      expect(response.status).toBe(201);
      expect(response.body.role).toBe('admin');
    });

    it('should return 409 for duplicate email', async () => {
      await registerUser({
        name: 'User One',
        email: 'dup@example.com',
        password: 'password123',
      });

      const response = await registerUser({
        name: 'User Two',
        email: 'dup@example.com',
        password: 'password456',
      });

      expect(response.status).toBe(409);
    });

    it('should return 400 for invalid data', async () => {
      const response = await registerUser({
        name: 'A',
        email: 'invalid-email',
        password: '123',
      });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Validation error');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await registerUser({
        name: 'Login User',
        email: 'login@example.com',
        password: 'password123',
      });
    });

    it('should login and return token', async () => {
      const response = await loginUser('login@example.com', 'password123');

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toMatchObject({
        email: 'login@example.com',
        role: 'user',
      });
      expect(response.body.user.passwordHash).toBeUndefined();
    });

    it('should return 401 for invalid credentials', async () => {
      const response = await loginUser('login@example.com', 'wrongpassword');

      expect(response.status).toBe(401);
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'not-an-email' });

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return current user when authenticated', async () => {
      await registerUser({
        name: 'Me User',
        email: 'me@example.com',
        password: 'password123',
      });

      const loginResponse = await loginUser('me@example.com', 'password123');

      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${loginResponse.body.token}`);

      expect(response.status).toBe(200);
      expect(response.body.email).toBe('me@example.com');
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/auth/me');

      expect(response.status).toBe(401);
    });

    it('should return 401 with invalid token', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalidtoken');

      expect(response.status).toBe(401);
    });
  });
});
