const mysql = require("mysql2/promise");
const { env } = require("./env");

const pool = mysql.createPool({
  ...env.database,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true
});

async function testConnection() {
  const connection = await pool.getConnection();
  await connection.ping();
  connection.release();
}

module.exports = {
  pool,
  testConnection
};
