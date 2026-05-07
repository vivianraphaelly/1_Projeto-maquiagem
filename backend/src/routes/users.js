const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET - Listar todos os usuários
router.get('/users', userController.getAllUsers);

// POST - Criar usuário
router.post('/users', userController.createUser);

module.exports = router;