const express = require("express");
const path = require("path");
const dotenv = require("dotenv");

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Servir arquivos estáticos (CSS, JS, Imagens)
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));

// Rota principal da aplicação
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "index.html"));
});

// Middleware para tratamento de rotas não encontradas (404)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "pages", "404.html"));
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor da Atividade 2 rodando em http://localhost:${PORT}`);
});
