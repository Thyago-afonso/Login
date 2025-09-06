const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Usuário e senha fixos
const USER = "admin";
const PASS = "1234";

// Rota de login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Requisição inválida" });
  }

  if (username === USER && password === PASS) {
    return res.status(200).json({ message: "Login bem-sucedido" });
  } else {
    return res.status(401).json({ message: "Usuário ou senha incorretos" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
