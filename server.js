const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

//Dados filmes
const filmes = [
  { id: 1, titulo: "Interestelar", genero: "Ficção Científica" },
  { id: 2, titulo: "Os Infiltrados", genero: "Crime" },
  { id: 3, titulo: "John Wick", genero: "Ação" }
];

const clientes = [];
let proximoIdCliente = 1;

//FILMES

//Listar todos os filmes
app.get('/filmes', (req, res) => {
  res.json(filmes);
});

//Query Param
app.get('/filmes/genero', (req, res) => {
  const { nome } = req.query;
  if (!nome) return res.status(400).json({ mensagem: "Informe o gênero na busca" });

  const filtrados = filmes.filter(f => f.genero.toLowerCase() === nome.toLowerCase());
  res.json(filtrados);
});

//CLIENTES

//Cadastrar novo cliente (com validação de email duplicado)
app.post('/clientes', (req, res) => {
  const { nome, email } = req.body;

  const emailExistente = clientes.find(c => c.email === email);
  if (emailExistente) {
    return res.status(400).json({ mensagem: "Este email já está cadastrado" });
  }

  const novoCliente = { id: proximoIdCliente++, nome, email };
  clientes.push(novoCliente);
  res.status(201).json(novoCliente);
});

//Route Param
app.get('/clientes/:id', (req, res) => {
  const idBuscado = Number(req.params.id);
  const cliente = clientes.find(c => c.id === idBuscado);

  if (!cliente) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }

  res.json(cliente);
});

app.get('/clientes', (req, res) => {
    res.json(clientes);
})

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
