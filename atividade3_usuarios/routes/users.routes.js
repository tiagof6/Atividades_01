const { Router } = require("express");
const { listUsers, addUser, deleteUser } = require("../database/users");

const router = Router();

// GET /users -> listar usuários
router.get("/", async (req, res) => {
  try {
    const users = await listUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users -> cadastrar usuário
router.post("/", async (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: "Nome e E-mail são campos obrigatórios." });
  }

  try {
    const newUser = await addUser(name, email);
    res.status(200).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /users/:id -> excluir usuário
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await deleteUser(Number(id));
    if (!deleted) {
      return res.status(404).json({ error: "Usuário não encontrado." });
    }
    res.status(200).json(deleted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
