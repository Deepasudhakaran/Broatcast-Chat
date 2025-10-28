// import express from "express";
// import Message from "../Models/Message.model.js";
// import Group from "../Models/Group.model.js";
// import User from "../Models/UserModel.js";

// // const router = express.Router();

// exports.postMessage = async (req, res) => {
//     try {
//        const { groupId, content, adminId } = req.body;
       
//          const message = await Message.create({
//            sender: adminId,
//            group: groupId,
//            content,
//          });
       
//          res.json({ success: true, message });
//     }
//     catch (erro) {
//         res.status(500).json({ error: "Internal Server Error" });

//     }
// };



import Message from "../Models/Message.model.js";
import Group from "../Models/Group.model.js";
import User from "../Models/UserModel.js";

export const postMessage = async (req, res) => {
  try {
    const { groupId, content, adminId } = req.body;

    const message = await Message.create({
      sender: adminId,
      group: groupId,
      content,
    });

    res.json({ success: true, message });
  } catch (error) {
    console.error("Error posting message:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


