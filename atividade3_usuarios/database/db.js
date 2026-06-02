const { Pool } = require("pg");
const dotenv = require("dotenv");

dotenv.config();

const config = {
  host: process.env.POSTGRES_HOST || "localhost",
  user: process.env.POSTGRES_USER || "postgres",
  password: process.env.POSTGRES_PASSWORD || "123",
  database: process.env.POSTGRES_DB || "bdaula",
  port: Number(process.env.POSTGRES_PORT) || 5432,
};

const pool = new Pool(config);

module.exports = pool;
