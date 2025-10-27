const { Schema, model } = require('mongoose');

// armazenando apenas os nomes, pq no enunciado ta assim
const LoanSchema = new Schema({
  user: { type: String, required: true },
  book: { type: String, required: true },
  loanDate: { type: String, required: true },
  returnDate: { type: String, required: true }
}, { timestamps: true, collection: 'Loans' });

module.exports = model('Loan', LoanSchema);
