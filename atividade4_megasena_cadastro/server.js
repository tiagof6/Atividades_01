const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { pool, initDatabase } = require("./database/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// Servir arquivos estáticos
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));

// Inicializar banco de dados
initDatabase().then(() => {
  // GET /senas -> listar jogos em ordem decrescente
  app.get("/senas", async (req, res) => {
    try {
      const result = await pool.query("SELECT * FROM senas ORDER BY id_sena DESC");
      res.status(200).json(result.rows);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // POST /senas -> cadastrar jogo
  app.post("/senas", async (req, res) => {
    const { nros } = req.body;
    if (!nros) {
      return res.status(400).json({ error: "Dezenas do jogo são obrigatórias." });
    }

    try {
      const result = await pool.query(
        "INSERT INTO senas (nros) VALUES ($1) RETURNING *",
        [nros]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Rota principal (Frontend)
  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages", "index.html"));
  });

  // Tratamento de 404
  app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public", "pages", "404.html"));
  });

  app.listen(PORT, () => {
    console.log(`Servidor da Atividade 4 rodando em http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error("Falha fatal ao inicializar banco de dados:", error);
});
