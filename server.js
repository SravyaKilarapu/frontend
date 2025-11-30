// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ----- MIDDLEWARE -----
app.use(cors());
app.use(express.json());

// ----- MONGODB CONNECTION -----
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://Frontend:Frontend1234@cluster0.lszjxap.mongodb.net/studentHub?appName=Cluster0";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ----- USER MODEL -----
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: String,
});

const User = mongoose.model("User", userSchema);

// ----- ROUTES -----
app.get("/", (req, res) => {
  res.send("Backend is running and DB is connected!");
});

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, role } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email and role are required",
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role,
    });

    await user.save();

    res.json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, role } = req.body;

    if (!email || !role) {
      return res.status(400).json({
        success: false,
        message: "Email and role are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      role,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found or role mismatch",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
});

// ----- START SERVER -----
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
