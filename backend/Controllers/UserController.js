// import express from "express";
// import Message from "../Models/Message.model.js";
// import Group from "../Models/Group.model.js";
// import User from "../Models/UserModel.js";

// // const router = express.Router();
// exports.fetchMessage = async (req, res) => {
//     try {
//        const user = await User.findById(req.params.userId).populate("groups");
//         const groupIds = user.groups.map(g => g._id);
      
//         const messages = await Message.find({ group: { $in: groupIds } })
//           .populate("sender", "name")
//           .sort({ timestamp: 1 });
      
//         res.json(messages);
//     }
//     catch (erro) {
//         res.status(500).json({ error: "Internal Server Error" });

//     }
// };



import Message from "../Models/Message.model.js";
import Group from "../Models/Group.model.js";
import User from "../Models/UserModel.js";

export const fetchMessage = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("groups");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const groupIds = user.groups.map((g) => g._id);

    const messages = await Message.find({ group: { $in: groupIds } })
      .populate("sender", "name")
      .sort({ timestamp: 1 });

    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

