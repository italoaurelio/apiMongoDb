const express = require('express');
const router = express.Router();
const User = require('../models/User');

// cria usuario
router.post('/', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    // msg simples, sem frescura
    res.status(400).json({ error: 'nao deu pra criar user', detalhe: err.message });
  }
});

// lista usuarios
router.get('/', async (req, res) => {
  const list = await User.find().lean();
  res.json(list);
});

module.exports = router;
