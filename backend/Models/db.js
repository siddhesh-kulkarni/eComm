const { Pool } = require("pg");

const usingNeon = process.env.DATABASE_URL?.includes("neon.tech");

const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: usingNeon ? { rejectUnauthorized: false } : undefined,
      }
    : {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT) || 5432,
        database: process.env.PGDATABASE || "ecommerce",
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
      }
);

const initializeDatabase = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `);
  console.log("PostgreSQL connected successfully");
};

initializeDatabase().catch((error) => {
  console.error("PostgreSQL connection failed", error);
});

module.exports = pool;