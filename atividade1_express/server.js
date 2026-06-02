const express = require("express");
const path = require("path");
const dotenv = require("dotenv");

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos da pasta public/assets
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));

// Rotas da aplicação para servir as páginas HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "login.html"));
});

app.get("/cadastro", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "pages", "cadastro.html"));
});

// Middleware para tratamento de rotas não encontradas (404)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "pages", "404.html"));
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor da Atividade 1 rodando em http://localhost:${PORT}`);
});
