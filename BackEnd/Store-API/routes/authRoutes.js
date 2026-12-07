
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// إنشاء حساب
router.post("/register", register);

// تسجيل الدخول
router.post("/login", login);

// تسجيل الخروج
router.post("/logout", logout);

// بيانات المستخدم الحالي (يتطلب تسجيل الدخول)
router.get("/me", protect, getMe);

module.exports = router;
