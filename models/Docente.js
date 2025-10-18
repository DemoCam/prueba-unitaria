const mongoose = require('mongoose');

const docenteSchema = new mongoose.Schema({
  cedula: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  correo: { type: String, required: true },
  telefono: String,
  departamento: String,
  titulo: String
});

module.exports = mongoose.model('Docente', docenteSchema);
