const { Schema, model } = require('mongoose');

const UserSchema = new Schema({
  name: { type: String, required: true, unique: true, trim: true },
  birthDate: { type: Date, required: true },
  sex: { type: String, required: true },
  address: { type: String, required: true }
}, { timestamps: true, collection: 'Users' });

module.exports = model('User', UserSchema);
