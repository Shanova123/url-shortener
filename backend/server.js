import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"; // ✅ Add CORS
import urlRoutes from "./routes/urlRoutes.js"; // Make sure this file exists

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors()); // Allow frontend requests
app.use(express.json()); // Parse JSON requests

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ✅ Basic test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// ✅ URL routes
app.use("/", urlRoutes);

// ✅ Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
