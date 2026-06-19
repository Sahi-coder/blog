// Creates the MySQL database (if it doesn't exist yet) before Sequelize connects to it.
const mysql = require('mysql2/promise');
require('dotenv').config();

(async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  const dbName = process.env.DB_NAME || 'blog_platform';
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
  console.log(`Database "${dbName}" is ready.`);
  await connection.end();
})().catch((err) => {
  console.error('Failed to initialize database:', err.message);
  process.exit(1);
});
