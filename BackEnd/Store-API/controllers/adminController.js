
const Product = require("../models/Product");
const Order = require("../models/Order");
const User = require("../models/User");

// Get Admin Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    // Run database queries at the same time
    const [
      totalProducts,
      totalOrders,
      totalUsers,
      revenueResult,
      recentOrders,
    ] = await Promise.all([
      // Count all products
      Product.countDocuments(),

      // Count all orders
      Order.countDocuments(),

      // Count all users
      User.countDocuments(),

      // Calculate delivered orders total
      Order.aggregate([
        {
          $match: {
            orderStatus: "delivered",
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: "$totalAmount",
            },
          },
        },
      ]),

      // Get latest 5 orders
      Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("items.name items.quantity shippingAddress.fullName totalAmount orderStatus paymentStatus createdAt"),
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue,
      },
      recentOrders,
    });

  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};

module.exports = {
  getDashboardStats,
};
