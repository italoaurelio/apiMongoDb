const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// cria livro
router.post('/', async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: 'nao deu pra criar livro', detalhe: err.message });
  }
});

// lista livros
router.get('/', async (req, res) => {
  const list = await Book.find().populate('author').lean();
  res.json(list);
});

module.exports = router;
