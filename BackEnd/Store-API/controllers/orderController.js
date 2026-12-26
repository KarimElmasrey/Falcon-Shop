
const Order = require("../models/Order");
const Product = require("../models/Product");

// Create a new order
const createOrder = async (req, res) => {
    try {

        const { items, shippingAddress } = req.body;

        // 1. Validate cart items
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty",
            });
        }

        // 2. Validate shipping information
        const requiredFields = [
            "fullName",
            "phone",
            "governorate",
            "city",
            "address",
        ];

        if (!shippingAddress) {
            return res.status(400).json({
                success: false,
                message: "Shipping information is required",
            });
        }

        for (const field of requiredFields) {
            if (
                typeof shippingAddress[field] !== "string" ||
                !shippingAddress[field].trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field} is required`,
                });
            }
        }

        // 3. Validate Egyptian phone number
        const phoneRegex = /^01[0125][0-9]{8}$/;

        if (!phoneRegex.test(shippingAddress.phone.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid Egyptian phone number",
            });
        }

        // 4. Validate product IDs and quantities
        const requestedItems = new Map();

        for (const item of items) {

            const productId = String(item.productId || "");
            const quantity = item.quantity;

            if (
                !productId ||
                !Number.isSafeInteger(quantity) ||
                quantity < 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product ID or quantity",
                });
            }

            // Combine duplicate product IDs
            requestedItems.set(
                productId,
                (requestedItems.get(productId) || 0) + quantity
            );
        }

        // 5. Fetch real products from MongoDB
        const productIds = [...requestedItems.keys()];

        const products = await Product.find({
            _id: { $in: productIds },
        });

        if (products.length !== productIds.length) {
            return res.status(400).json({
                success: false,
                message: "One or more products do not exist",
            });
        }

        // 6. Build order items using database prices
        let subtotal = 0;

        const orderItems = products.map((product) => {

            const quantity = requestedItems.get(
                String(product._id)
            );

            const stock = Number(product.stock) || 0;

            if (stock <= 0 || quantity > stock) {
                throw new Error(
                    `${product.name} is out of stock or has insufficient stock`
                );
            }

            const price = Number(product.price);

            if (!Number.isFinite(price) || price < 0) {
                throw new Error(
                    `Invalid price for product: ${product.name}`
                );
            }

            subtotal += price * quantity;

            return {
                productId: String(product._id),
                name: product.name,
                image: product.image || "",
                price,
                quantity,
            };
        });

        // 7. Calculate total on the server
        const shippingCost = 0;
        const totalAmount = subtotal + shippingCost;

        // 8. Save order in MongoDB
        const order = await Order.create({
            items: orderItems,

            shippingAddress: {
                fullName: shippingAddress.fullName.trim(),
                phone: shippingAddress.phone.trim(),
                governorate: shippingAddress.governorate.trim(),
                city: shippingAddress.city.trim(),
                address: shippingAddress.address.trim(),
                notes: (shippingAddress.notes || "").trim(),
            },

            subtotal,
            shippingCost,
            totalAmount,

            paymentMethod: "cash_on_delivery",
        });

        // 9. Send response
        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            order: {
                _id: order._id,
                totalAmount: order.totalAmount,
                orderStatus: order.orderStatus,
                createdAt: order.createdAt,
            },
        });

    } catch (error) {

        console.error("Create Order Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to create order",
        });
    }
};


// Get all orders (Admin)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get All Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
};


// Update order status (Admin)

const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const allowedOrderStatuses = [
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    const allowedPaymentStatuses = [
      "pending",
      "paid",
      "failed",
    ];

    // Build update object independently
    const updates = {};

    if (orderStatus !== undefined) {
      if (!allowedOrderStatuses.includes(orderStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order status",
        });
      }

      updates.orderStatus = orderStatus;
    }

    if (paymentStatus !== undefined) {
      if (!allowedPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment status",
        });
      }

      updates.paymentStatus = paymentStatus;
    }

    // Require at least one field
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No status provided",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order,
    });

  } catch (error) {
    console.error("Update Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update order",
    });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  updateOrderStatus,
};