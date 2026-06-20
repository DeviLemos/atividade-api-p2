const mongoose = require('mongoose');
const env = require('./env');

const connectMongo = async () => {
  await mongoose.connect(env.mongoUri);
};

module.exports = { connectMongo, mongoose };
