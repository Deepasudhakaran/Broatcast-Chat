import express from "express";
import Message from "../Models/Message.model.js";
import Group from "../Models/Group.model.js";
import User from "../Models/UserModel.js";

const router = express.Router();

// Admin send message to group
router.post("/admin/send-message", async (req, res) => {
  const { groupId, content, adminId } = req.body;

  const message = await Message.create({
    sender: adminId,
    group: groupId,
    content,
  });

  res.json({ success: true, message });
});

// User fetch messages
router.get("/user/messages/:userId", async (req, res) => {
  const user = await User.findById(req.params.userId).populate("groups");
  const groupIds = user.groups.map(g => g._id);

  const messages = await Message.find({ group: { $in: groupIds } })
    .populate("sender", "name")
    .sort({ timestamp: 1 });

  res.json(messages);
});

export default router;
