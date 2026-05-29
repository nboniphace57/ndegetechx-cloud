require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(cors());
app.use(cookieParser());

/* ================= PORT ================= */
const PORT = process.env.PORT || 3000;

/* ================= DATABASE ================= */
console.log("MONGO_URL =", process.env.MONGO_URL);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ MongoDB Error:", err.message));

connectDB();

/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => {
  res.send("🚀 NdegeTechX Backend Running");
});

/* ================= AUTH TEST ================= */
app.post("/register", (req, res) => {
  res.json({ success: true, message: "Register endpoint working" });
});

app.post("/login", (req, res) => {
  res.json({ success: true, message: "Login endpoint working" });
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`🚀 NdegeTechX running on port ${PORT}`);
});
