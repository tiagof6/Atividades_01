const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { initDatabase } = require("./database/users");
const userRoutes = require("./routes/users.routes");

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware para processar JSON e formulários
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (CSS, JS, Imagens)
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));

// Inicializar banco de dados e depois iniciar rotas e servidor
initDatabase().then(() => {
  // Rotas da API de usuários
  app.use("/users", userRoutes);

  // Rota principal (Frontend)
  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages", "index.html"));
  });

  // Tratamento de 404
  app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public", "pages", "404.html"));
  });

  // Iniciar servidor
  app.listen(PORT, () => {
    console.log(`Servidor da Atividade 3 rodando em http://localhost:${PORT}`);
  });
}).catch(error => {
  console.error("Falha fatal ao inicializar banco de dados:", error);
});
