require('dotenv').config();
const mongoose = require('mongoose');

// importa models pra forcar a criacao das colecoes depois
require('../src/models/Author');
require('../src/models/User');
require('../src/models/Book');
require('../src/models/Loan');

(async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('coloca o MONGODB_URI no .env ai pfv');
    process.exit(1);
  }
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri);
    const db = mongoose.connection.db;

    // dropa o banco inteiro (mais facil do que ficar dropando uma por uma)
    await db.dropDatabase();
    console.log('db dropado, zerado');

    // recria as colecoes vazias
    const wantCollections = ['Authors', 'Users', 'Books', 'Loans'];
    for (const name of wantCollections) {
      await db.createCollection(name);
      console.log('criada colecao', name);
    }

    console.log('tudo pronto (colecoes zeradas)');
    process.exit(0);
  } catch (err) {
    console.error('deu ruim pra zerar colecoes', err);
    process.exit(2);
  }
})();
