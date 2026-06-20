require('dotenv').config();

const env = {
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    port: parseInt(process.env.MYSQL_PORT, 10) || 3306,
    database: process.env.MYSQL_DATABASE || 'atividade_api',
    user: process.env.MYSQL_USER || 'atividade_user',
    password: process.env.MYSQL_PASSWORD || 'atividade_pass',
  },
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/atividade_api',
  bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10,
};

if (!env.jwtSecret) {
  throw new Error('JWT_SECRET environment variable is required');
}

module.exports = env;
