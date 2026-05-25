const mysql = require('mysql2/promise');
const config = require('../env/mysqlConfig');
const pool  = mysql.createPool(config);

(async () => {
  try {
    const connection = await pool.getConnection();

    console.log('connected to the database');

    connection.release();
  } catch (error) {
    console.error('Error connecting to the database', error);
  }
})();

module.exports = pool;