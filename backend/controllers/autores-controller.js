const AutorModel = require('../models/autor-model');

function listarAutores(req, res) {
  res.json(AutorModel.listarTodos());
}

module.exports = {
  listarAutores
};