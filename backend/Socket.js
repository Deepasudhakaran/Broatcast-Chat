// // server/socket.js
// import { Server } from "socket.io";
// import http from "http";
// import app from "./App.js";

// const server = http.createServer(app);

// // Initialize Socket.io
// const io = new Server(server, {
//   cors: {
//     origin: "*", // or frontend URL: "http://localhost:5173"
//     methods: ["GET", "POST"],
//   },
// });

// io.on("connection", (socket) => {
//   console.log("🟢 User connected:", socket.id);

//   // When user joins their groups
//   socket.on("joinGroups", (groupIds) => {
//     if (Array.isArray(groupIds)) {
//       groupIds.forEach((id) => socket.join(id));
//       console.log(`User ${socket.id} joined groups:`, groupIds);
//     }
//   });

//   // When admin sends a broadcast message
//   socket.on("adminMessage", ({ groupId, content }) => {
//     console.log(`📢 Admin sent message to group ${groupId}:`, content);

//     // Emit message to all users in that group
//     io.to(groupId).emit("receiveMessage", { content });
//   });

//   // When user disconnects
//   socket.on("disconnect", () => {
//     console.log("🔴 User disconnected:", socket.id);
//   });
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));





// import { Server } from "socket.io";
// import http from "http";
// import app from "./App.js";

// const server = http.createServer(app);

// const io = new Server(server, {
//   cors: {
//     origin: "*", // change to frontend URL in production
//     methods: ["GET", "POST"],
//   },
// });

// io.on("connection", (socket) => {
//   console.log("🟢 User connected:", socket.id);

//   // When user joins groups
//   socket.on("joinGroups", (groupIds) => {
//     if (Array.isArray(groupIds)) {
//       groupIds.forEach((id) => socket.join(id));
//       console.log(`User ${socket.id} joined groups:`, groupIds);
//     }
//   });

//   // When admin broadcasts a message
//   socket.on("adminMessage", ({ groupId, content }) => {
//     console.log(`📢 Admin message to group ${groupId}:`, content);
//     io.to(groupId).emit("receiveMessage", { content });
//   });

//   socket.on("disconnect", () => {
//     console.log("🔴 User disconnected:", socket.id);
//   });
// });

// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
