
const mongoose = require("mongoose");
const Product = require("../models/Product");

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get one product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create product - Admin Only
const createProduct = async (req, res) => {
  try {
    const {
      name,
      image,
      images,
      description,
      price,
      oldPrice,
      discount,
      category,
      brand,
      rating,
      reviews,
      featured,
      isNewArrival,
      stock,
    } = req.body;

    // Validate required fields
    if (!name || !name.trim() || price === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price and category are required.",
      });
    }

    const parsedPrice = Number(price);

    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid price.",
      });
    }

    // Generate a unique string ID
    const productId = new mongoose.Types.ObjectId().toString();

    // Create product using allowed fields only
    const product = await Product.create({
      _id: productId,
      name: name.trim(),
      image,
      images,
      description,
      price: parsedPrice,
      oldPrice,
      discount,
      category,
      brand,
      rating,
      reviews,
      featured,
      isNewArrival,
      stock,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      product,
    });

  } catch (error) {
    console.error("Create Product Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this ID already exists.",
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create product.",
    });
  }
};

// Update product - Admin Only
const updateProduct = async (req, res) => {
  try {
    const {
      name,
      image,
      images,
      description,
      price,
      oldPrice,
      discount,
      category,
      brand,
      rating,
      reviews,
      featured,
      isNewArrival,
      stock,
    } = req.body;

    // Prepare updated data
    const updatedData = {
      name,
      image,
      images,
      description,
      price,
      oldPrice,
      discount,
      category,
      brand,
      rating,
      reviews,
      featured,
      isNewArrival,
      stock,
    };

    // Remove fields that were not sent
    Object.keys(updatedData).forEach((key) => {
      if (updatedData[key] === undefined) {
        delete updatedData[key];
      }
    });

    // Validate name if provided
    if (name !== undefined && (!name || !name.trim())) {
      return res.status(400).json({
        success: false,
        message: "Product name cannot be empty.",
      });
    }

    if (name !== undefined) {
      updatedData.name = name.trim();
    }

    // Validate price if provided
    if (price !== undefined) {
      const parsedPrice = Number(price);

      if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid price.",
        });
      }

      updatedData.price = parsedPrice;
    }

    // Find product and update it
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      product,
    });

  } catch (error) {
    console.error("Update Product Error:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update product.",
    });
  }
};


// Delete Product
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (error) {
    console.error("Delete Product Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};


module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};