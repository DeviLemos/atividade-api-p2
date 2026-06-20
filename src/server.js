const app = require('./app');
const env = require('./config/env');
const { connectMongo } = require('./config/mongo');
const { connectMySQL } = require('./config/mysql');

const startServer = async () => {
  try {
    await connectMySQL();
    await connectMongo();

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
