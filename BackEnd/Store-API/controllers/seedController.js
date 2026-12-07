
const Product = require("../models/Product");

const seedProducts = async (req, res) => {
    try {
        const products = req.body.products;

        // التأكد إن البيانات وصلت بالشكل الصحيح
        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No products provided",
            });
        }

        // تجهيز المنتجات للحفظ أو التحديث
        const operations = products.map((product) => {
            const { _id, ...productData } = product;

            return {
                updateOne: {
                    filter: { _id: String(_id) },
                    update: {
                        $set: productData,
                        $setOnInsert: { _id: String(_id) },
                    },
                    upsert: true,
                },
            };
        });

        // تنفيذ العمليات مرة واحدة
        const result = await Product.bulkWrite(operations);

        res.status(200).json({
            success: true,
            received: products.length,
            inserted: result.upsertedCount,
            modified: result.modifiedCount,
            matched: result.matchedCount,
            message: "Products seeded successfully",
        });

    } catch (error) {
        console.error("Seed Error:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { seedProducts };
