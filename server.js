const express = require("express")

const app = express();

app.get("/", (req, res) => {
    res.send("Olá mundo Dev");
})

app.get("/sistema/perfil", (req, res) => {
    res.send("OI");
})

app.listen(3000, () => {
    console.log(`Servidor rodando na porta http://localhost:3000/`)
})
