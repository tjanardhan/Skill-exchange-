const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'skill_exchange',
  password: 'janardhan123',
  port: 5432,
});

module.exports = pool;
