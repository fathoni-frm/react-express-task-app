const mysql = require("mysql2/promise"); 

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function testDbConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("Berhasil terhubung ke database!");
    connection.release(); 
  } catch (error) {
    console.error("Gagal terhubung ke database:", error.message);
    process.exit(1);
  }
}

testDbConnection();

module.exports = pool;