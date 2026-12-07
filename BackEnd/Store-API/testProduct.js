
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const testProduct = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected!");

        // Create a test product
        const product = await Product.create({
            _id: "test-001",
            name: "Falcon Test T-Shirt",
            image: "/product_test.jpeg",
            description: "This is a test product.",
            price: 250,
            category: "Men",
            brand: "Nike",
            stock: 10,
        });

        console.log("Product Saved Successfully!");
        console.log(product);

        // Delete the test product
        await Product.deleteOne({ _id: "test-001" });
        console.log("Test Product Deleted Successfully!");

    } catch (error) {
        console.error("Test Error:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("Database Disconnected!");
    }
};

testProduct();
