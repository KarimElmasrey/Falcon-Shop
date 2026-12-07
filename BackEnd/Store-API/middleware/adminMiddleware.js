
const adminOnly = (req, res, next) => {
  // التأكد إن المستخدم مسجل دخوله
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please login first.",
    });
  }

  // التأكد إن المستخدم Admin
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin privileges required.",
    });
  }

  // السماح باستكمال الطلب
  next();
};

module.exports = { adminOnly };
