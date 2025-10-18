require('dotenv').config();
const mongoose = require('mongoose');
const Docente = require('../models/Docente');

describe('Pruebas de conexión y modelo base Docente', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('Debe guardar un docente en la base de datos', async () => {
    const docente = new Docente({
      cedula: '987654321',
      nombre: 'Prueba Uno',
      correo: 'prueba@univalle.edu.co',
      telefono: '12345678'
    });

    const savedDocente = await docente.save();
    expect(savedDocente.cedula).toBe('987654321');

    // Limpieza
    await Docente.deleteOne({ _id: savedDocente._id });
  });

  it('Debe conectarse correctamente a la base de datos', () => {
    expect(mongoose.connection.readyState).toBe(1); // 1 = conectado
  });
});
