
const express = require("express");

const router = express.Router();

const {
    getAllProducts,
    getProductById,
    createProduct,
} = require("../controllers/productController");

const { seedProducts } = require("../controllers/seedController");


// GET all products
router.get("/", getAllProducts);
// POST create product
router.post("/", createProduct);
// & ملاحظة: مسار /seed مخصص لعملية تجهيز البيانات أثناء التطوير؛ لا تتركه مفتوحًا للعامة عند نشر الموقع. &
router.post("/seed", seedProducts);
// GET product by ID
router.get("/:id", getProductById);

module.exports = router;
