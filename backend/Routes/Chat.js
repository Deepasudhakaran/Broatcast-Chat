const express = require('express');
const Message = require('../Models/Message.model');
const router = express.Router();
const auth = require('../Middleware/Auth'); 

router.get('/messages', auth, async (req, res) => {
  try {
    const messages = await Message.find({ group: req.user.group }).sort({ timestamp: -1 }).limit(50);
    res.json(messages.reverse());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/messages', auth, async (req, res) => {
  try {
    const { text, targetGroup } = req.body; // targetGroup for admin
    const group = req.user.role === 'admin' && targetGroup ? targetGroup : req.user.group;
    const message = new Message({ user: req.user.username || 'Anonymous', text, group });
    await message.save();
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;