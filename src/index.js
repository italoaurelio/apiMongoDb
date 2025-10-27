require('dotenv').config();
const express = require('express');
const cors = require('cors');

// import db connect (a gente cria ja-ja)
const { connectMongo } = require('./lib/db');

const app = express();
app.use(cors());
app.use(express.json());

// rotas basicas (vamos substituir depois)
app.get('/', (req, res) => {
  res.json({ ok: true, msg: 'api biblioteca on' });
});

// plug de rotas (vamos criar arquivos dps)
app.use('/users', require('./routes/users'));
app.use('/authors', require('./routes/authors'));
app.use('/books', require('./routes/books'));
app.use('/loans', require('./routes/loans'));

const PORT = process.env.PORT || 3000;

connectMongo()
  .then(() => {
    app.listen(PORT, () => console.log(`api ouvindo na porta ${PORT}`));
  })
  .catch((err) => {
    console.error('falha pra conectar no mongo', err);
    process.exit(1);
  });
