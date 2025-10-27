const express = require('express');
const router = express.Router();
const Loan = require('../models/Loan');
const Book = require('../models/Book');
const User = require('../models/User');

// regra de emprestimo meio gambiarra mas funciona
router.post('/', async (req, res) => {
  try {
    const { userId, bookId } = req.body;
    if (!userId || !bookId) return res.status(400).json({ error: 'manda userId e bookId' });

    const [user, book] = await Promise.all([
      User.findById(userId),
      Book.findById(bookId)
    ]);

    if (!user) return res.status(404).json({ error: 'usuario nao existe' });
    if (!book) return res.status(404).json({ error: 'livro nao existe' });

    const now = new Date();

    // se nao ta disponivel, mas a data esperada ja passou, pode emprestar dnv
    const canOverride = !book.isAvailable && book.expectedReturnDate && (new Date(book.expectedReturnDate) < now);

    if (!book.isAvailable && !canOverride) {
      return res.status(409).json({ error: 'livro ja emprestado' });
    }

    // define data de retorno prevista = 3 dias
    const expected = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

    // cria o emprestimo gravando nomes, pq o professor pediu assim no schema
    const loan = await Loan.create({
      user: user.name,
      book: book.title,
      loanDate: now.toISOString(),
      returnDate: expected.toISOString()
    });

    // atualiza o livro
    book.isAvailable = false;
    book.expectedReturnDate = expected;
    await book.save();

    res.status(201).json({ ok: true, loan });
  } catch (err) {
    res.status(400).json({ error: 'nao deu pra fazer emprestimo', detalhe: err.message });
  }
});

module.exports = router;
