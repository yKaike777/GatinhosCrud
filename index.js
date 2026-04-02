const mongoose = require('mongoose');

const GatinhoModel = require('./Models/GatinhoModel');
const GatinhoController = require('./Controllers/gatinhoController');

const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

mongoose.connect('mongodb://localhost:27017/gatinhos');

app.get('/', (req, res) => {
  res.send('Bem-vindo ao melhor site de gatinhos do mundo!');
});


// ===============================================================
// =                            ROTAS                            =
// ===============================================================

app.get('/gatinhos', GatinhoController.getGatinhos); // Ver gatinhos
app.post('/gatinhos', GatinhoController.createGatinho); // Criar gatinho
app.get('/gatinhos/:id', GatinhoController.getGatinhoById); // Ver gatinho específico
app.put('/gatinhos/:id', GatinhoController.updateGatinho); // Atualizar gatinho
app.delete('/gatinhos/:id', GatinhoController.deleteGatinho); // Deletar gatinho

app.get('/gatinhos/meow/:id', GatinhoController.meowGatinho); // Fazer o gatinho miar

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})