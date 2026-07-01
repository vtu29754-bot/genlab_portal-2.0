// ============================================================
// FILE: server/src/db.js
// PURPOSE: MySQL2 connection pool — shared across all routes
// ============================================================
const mysql  = require('mysql2/promise');
const config = require('./config');

const pool = mysql.createPool({
  host:            config.db.host,
  user:            config.db.user,
  password:        config.db.password,
  database:        config.db.database,
  waitForConnections: true,
  connectionLimit:    10,
  charset:            'utf8mb4',
});

module.exports = pool;
