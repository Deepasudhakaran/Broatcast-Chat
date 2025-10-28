const express = require('express');
const Message = require('../models/Message');
const router = express.Router();
router.get('/messages', async (req, res) => {
  const messages = await Message.find().sort({ timestamp: -1 }).limit(50);
  res.json(messages.reverse());
});
router.post('/messages', async (req, res) => {
  const { user, text } = req.body;
  const message = new Message({ user, text });
  await message.save();
  res.json(message);
});
module.exports = router;
