// import mongoose from "mongoose";

// const messageSchema = new mongoose.Schema({
//   sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Admin ID
//   group: { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
//   content: String,
//   timestamp: { type: Date, default: Date.now }
// });

// export default mongoose.model("Message", messageSchema);




const mongoose = require('mongoose');
const MessageSchema = new mongoose.Schema({
   user: { type: String, required: true },
  text: { type: String, required: true },
  group: { type: String, required: true, enum: ['women', 'men'] }, // Add group
  timestamp: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Message', MessageSchema);
