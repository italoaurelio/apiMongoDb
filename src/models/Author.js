const { Schema, model } = require('mongoose');

// autor, sem frescura
const AuthorSchema = new Schema({
  name: { type: String, required: true, unique: true, trim: true },
  birthDate: { type: Date, required: true },
  sex: { type: String, required: true },
  writingGenre: { 
    type: String, 
    required: true, 
    enum: ['Novel', 'Poetry', 'Fantasy', 'Fiction', 'Mystery', 'Suspense'] 
  }
}, { timestamps: true, collection: 'Authors' });

module.exports = model('Author', AuthorSchema);
