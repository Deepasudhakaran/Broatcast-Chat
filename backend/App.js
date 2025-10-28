// // server/app.js
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";

// // Import routes
// const userRoutes =require("./Routes/UserRouter.js") ;
// const adminRoutes = require("./Routes/AdminRoutes.js") ;
// const connectDB = require('./Cofig/Db.Connection.js')

// dotenv.config();
// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// connectDB();

// // Routes
// app.use("/user", userRoutes);
// app.use("/admin", adminRoutes);

// // MongoDB connection
// // mongoose
// //   .connect(process.env.MONGO_URI || "mongodb://localhost:27017/broadcastApp")
// //   .then(() => console.log("✅ MongoDB connected"))
// //   .catch((err) => console.error("❌ MongoDB error:", err));

// // export default app;


// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });






import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Config/Db.Connection.js";
import userRouter from "./Routes/UserRouter.js";
import adminRouter from "./Routes/AdminRoutes.js";

dotenv.config();

const app = express();



import groupRouter from "./Routes/GroupRoutes.js";

app.use("/groups", groupRouter);

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/user", userRouter);
app.use("/admin", adminRouter);

export default app;
