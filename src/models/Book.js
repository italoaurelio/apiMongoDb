const { Schema, model, Types } = require('mongoose');

const BookSchema = new Schema({
  title: { type: String, required: true, trim: true },
  synopsis: { type: String, required: true },
  year: { type: Number, required: true },
  author: { type: Types.ObjectId, ref: 'Author', required: true },
  isAvailable: { type: Boolean, default: true },
  expectedReturnDate: { type: Date, default: null }
}, { timestamps: true, collection: 'Books' });

module.exports = model('Book', BookSchema);
