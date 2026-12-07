
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        // Product ID
        _id: {
            type: String,
            required: true,
        },

        // Product Information
        name: {
            type: String,
            required: true,
            trim: true,
        },

        image: {
            type: String,
            // required: true,
            default: "",
        },

        images: {
            type: [String],
            default: [],
        },

        description: {
            type: String,
            default: "",
        },

        // Pricing
        price: {
            type: Number,
            required: true,
            min: 0,
        },

        oldPrice: {
            type: Number,
            default: null,
        },

        discount: {
            type: Number,
            default: 0,
        },

        // Classification
        category: {
            type: String,
            required: true,
            enum: ["Men", "Women", "Kids", "Accessories"],
        },

        brand: {
            type: String,
            default: "",
        },

        // Product Details
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },

        
        reviews: {
            type: Number,
            default: 0,
            min: 0,
        },

        featured: {
            type: Boolean,
            default: false,
        },

        isNewArrival: {
            type: Boolean,
            default: false,
        },

        stock: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
