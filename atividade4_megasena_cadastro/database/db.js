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

const initDatabase = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS senas (
      id_sena SERIAL PRIMARY KEY,
      nros VARCHAR(100) NOT NULL
    );
  `;
  try {
    await pool.query(query);
    console.log("Tabela 'senas' verificada/criada no PostgreSQL com sucesso.");
  } catch (error) {
    console.error("Erro ao verificar/criar tabela 'senas':", error.message);
  }
};

module.exports = {
  pool,
  initDatabase,
};
