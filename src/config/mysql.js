const { Sequelize } = require('sequelize');
const env = require('./env');

const sequelize = new Sequelize(
  env.mysql.database,
  env.mysql.user,
  env.mysql.password,
  {
    host: env.mysql.host,
    port: env.mysql.port,
    dialect: 'mysql',
    logging: env.nodeEnv === 'development' ? console.log : false,
  }
);

const connectMySQL = async () => {
  await sequelize.authenticate();
  await sequelize.sync();
};

module.exports = { sequelize, connectMySQL };
