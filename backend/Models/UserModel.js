
const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  group: { type: String, required: true, enum: ['women', 'men'] }, // Group: women or men
  role: { type: String, default: 'user', enum: ['user', 'admin'] } // Role: user or admin
});
module.exports = mongoose.model('User', UserSchema);
