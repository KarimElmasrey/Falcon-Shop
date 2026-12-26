
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const cors = require("cors");
const cookieParser = require("cookie-parser");

// ================= IMPORT ROUTES =================

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

// ================= CREATE APP =================

const app = express();

// ================= CORS =================

const allowedOrigins = [
  "http://localhost:5173",
  "https://falcon-store.vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// ================= MIDDLEWARES =================

app.use(express.json());
app.use(cookieParser());

// ================= DATABASE CONNECTION =================

app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing in environment variables.");
      }

      await mongoose.connect(process.env.MONGO_URI);
      console.log("MongoDB Connected Successfully!");
    }

    next();
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// ================= ROUTES =================

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// ================= TEST ROUTE =================

app.get("/", (req, res) => {
  res.send("Falcon Store API is Running!");
});

// ================= LOCAL SERVER =================

// تشغيل السيرفر محليًا فقط
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Falcon Store API is running on port ${PORT}`);
  });
}

// ================= VERCEL EXPORT =================

module.exports = app;
