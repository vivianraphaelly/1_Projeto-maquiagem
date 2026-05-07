const connection = require('../database/connection');

const userModel = {
  // Busca todos os usuários no banco
  getAllUsers: (callback) => {
    const query = 'SELECT * FROM users';
    connection.query(query, callback);
  },

  // Insere um novo usuário no banco
  createUser: (userData, callback) => {
    const query = 'INSERT INTO users (name, email) VALUES (?, ?)';
    connection.query(query, [userData.name, userData.email], callback);
  }
};

module.exports = userModel;