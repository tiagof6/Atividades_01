const pool = require("../database/db");

// GET /api -> obter último concurso
const last = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM megasena ORDER BY concurso DESC LIMIT 1"
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Nenhum concurso cadastrado no banco." });
    }
    
    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/:concurso -> obter concurso por número
const getConcurso = async (req, res) => {
  const { concurso } = req.params;

  // Validação: verificar se o parâmetro é numérico
  const senaNum = Number(concurso);
  if (isNaN(senaNum) || senaNum <= 0) {
    return res.status(400).json({ error: "O número do concurso deve ser um número inteiro positivo." });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM megasena WHERE concurso = $1",
      [senaNum]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: `Concurso nº ${senaNum} não encontrado.` });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  last,
  getConcurso,
};
