import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

// ✅ CORS Setup
const allowedOrigins = [
  "http://localhost:5173",
  "https://vybesync-k7hyepulq-samuel-njomo-njoroges-projects.vercel.app",
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    if (!allowedOrigins.includes(origin)) {
      return callback(new Error("CORS not allowed from this origin"), false);
    }
    callback(null, true);
  },
  credentials: true,
}));

app.use(express.json());

// ✅ Routes
app.use("/api/auth", authRoutes);

app.get("/api/test", (req, res) => {
  res.status(200).json({ message: "API working correctly ✅" });
});

app.get("/", (req, res) => {
  res.send("VybeSync Backend is live 🚀");
});

// ✅ MongoDB Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });
