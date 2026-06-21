const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id           SERIAL PRIMARY KEY,
      email        VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      plan         VARCHAR(20) DEFAULT 'free',
      stripe_customer_id     VARCHAR(255),
      stripe_subscription_id VARCHAR(255),
      created_at   TIMESTAMP DEFAULT NOW()
    )
  `);
}

module.exports = { pool, initDb };
