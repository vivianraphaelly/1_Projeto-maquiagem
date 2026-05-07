const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});