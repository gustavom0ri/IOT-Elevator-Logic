const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.post("/sensores", (req, res) => {
  const { presenca, obstrucao, porta } = req.body;

  console.log(`Sensor de obstrução (${obstrucao})`);
  console.log(`Sensor de presença (${presenca})`);
  console.log(porta === 1 ? "Porta Aberta\n" : "Porta Fechada\n");

  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Servidor IoT rodando em http://localhost:${port}`);
});
