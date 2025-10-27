const mongoose = require('mongoose');

// funcao besta pra conectar no mongo
async function connectMongo() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI faltando no .env (coloca la pls)');
  }
  // umas configs padrao
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  console.log('conectado no mongo (eu acho)');
}

module.exports = { connectMongo };
