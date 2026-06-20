const request = require('supertest');
const app = require('../src/app');

const registerUser = async (userData) => {
  const response = await request(app)
    .post('/api/auth/register')
    .send(userData);
  return response;
};

const loginUser = async (email, password) => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({ email, password });
  return response;
};

const createAdminAndUser = async () => {
  await registerUser({
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin',
  });

  await registerUser({
    name: 'Regular User',
    email: 'user@test.com',
    password: 'user1234',
  });

  const adminLogin = await loginUser('admin@test.com', 'admin123');
  const userLogin = await loginUser('user@test.com', 'user1234');

  return {
    adminToken: adminLogin.body.token,
    userToken: userLogin.body.token,
    adminUser: adminLogin.body.user,
    regularUser: userLogin.body.user,
  };
};

module.exports = {
  registerUser,
  loginUser,
  createAdminAndUser,
};
