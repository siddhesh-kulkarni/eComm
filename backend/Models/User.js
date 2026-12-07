const pool = require("./db");

const findByEmail = async (email) => {
  const result = await pool.query(
    "SELECT id, name, email, password FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

const createUser = async ({ name, email, password }) => {
  const result = await pool.query(
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
    [name, email, password]
  );
  return result.rows[0];
};

module.exports = { findByEmail, createUser };
