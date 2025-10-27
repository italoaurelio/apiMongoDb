const express = require('express');
const router = express.Router();
const Author = require('../models/Author');

// cria autor
router.post('/', async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    res.status(400).json({ error: 'nao deu pra criar autor', detalhe: err.message });
  }
});

// lista autores
router.get('/', async (req, res) => {
  const list = await Author.find().lean();
  res.json(list);
});

module.exports = router;
