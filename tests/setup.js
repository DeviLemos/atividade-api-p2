require('dotenv').config({ path: '.env' });

const { connectMongo, mongoose } = require('../src/config/mongo');
const { connectMySQL, sequelize } = require('../src/config/mysql');
const User = require('../src/models/User');
const Car = require('../src/models/Car');
const Motorcycle = require('../src/models/Motorcycle');
const ClothingBrand = require('../src/models/ClothingBrand');

let isConnected = false;

beforeAll(async () => {
  if (!isConnected) {
    await connectMySQL();
    await connectMongo();
    isConnected = true;
  }
});

beforeEach(async () => {
  await User.destroy({ where: {}, truncate: true, force: true });
  await Car.deleteMany({});
  await Motorcycle.deleteMany({});
  await ClothingBrand.deleteMany({});
});

afterAll(async () => {
  await sequelize.close();
  await mongoose.connection.close();
});

module.exports = {
  User,
  Car,
  Motorcycle,
  ClothingBrand,
};
