const pool = require("./db");

// Inicializa a tabela caso ela não exista
const initDatabase = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id_user INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL
    );
  `;
  try {
    await pool.query(query);
    console.log("Tabela 'users' verificada/criada no PostgreSQL com sucesso.");
  } catch (error) {
    console.error("Erro ao verificar/criar tabela 'users':", error.message);
  }
};

const listUsers = async () => {
  const res = await pool.query("SELECT * FROM users ORDER BY name ASC");
  return res.rows;
};

const addUser = async (name, email) => {
  const res = await pool.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
    [name, email]
  );
  return res.rows[0];
};

const deleteUser = async (id) => {
  const res = await pool.query(
    "DELETE FROM users WHERE id_user = $1 RETURNING *",
    [id]
  );
  return res.rows[0];
};

module.exports = {
  initDatabase,
  listUsers,
  addUser,
  deleteUser,
};
