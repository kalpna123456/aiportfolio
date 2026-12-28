const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection Caching (Localhost aur Vercel dono ke liye)
let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  try {
    await mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/loginformreact");
    isConnected = true;
    console.log("✦ MongoDB Connected!");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
  }
}

// Contact Form Schema & Model
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);

// Test Route (API status check karne ke liye)
app.get("/api/contact", (req, res) => {
  res.status(200).json({ status: "Kalpna.AI React Backend API is Live! ✦" });
});

// POST Route: React form se bheja gaya data MongoDB mein save karne ke liye
app.post("/api/contact", async (req, res) => {
  await connectDB();

  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please fill all fields!" });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(200).json({ success: true, message: "Message saved to database!" });
  } catch (err) {
    console.error("Save Error:", err);
    res.status(500).json({ error: "Server error while saving message." });
  }
});

// Localhost par server chalane ke liye
if (process.env.NODE_ENV !== "production") {
  const PORT = 5000;
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  });
}

module.exports = app;
