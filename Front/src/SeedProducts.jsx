
import { useState } from "react";
import { all_products } from "./assets/data";

export default function SeedProducts() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSeed = async () => {
        try {
            setLoading(true);
            setMessage("");

            // تجهيز المنتجات قبل إرسالها إلى Backend
            const products = all_products.map((product) => {
                const { isNew, ...productData } = product;

                return {
                    ...productData,

                    // الحفاظ على ID الأصلي
                    _id: String(product._id),

                    // تصحيح مسارات الصور
                    image: product.image?.replace(/^\/public\//, "/") || "",

                    images: (product.images || []).map((img) =>
                        img.replace(/^\/public\//, "/")
                    ),

                    // القيم الافتراضية للبيانات الناقصة
                    oldPrice: product.oldPrice ?? null,
                    rating: product.rating ?? 0,
                    reviews: product.reviews ?? 0,
                    discount: product.discount ?? 0,
                    featured: product.featured ?? false,
                    isNewArrival: isNew ?? false,
                    stock: product.stock ?? 0,
                };
            });

            // إرسال المنتجات إلى Backend
            const response = await fetch(
                "https://falcon-shop-i96s.vercel.app/api/products/seed",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ products }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to import products"
                );
            }

            setMessage(
                `تم بنجاح! عدد المنتجات المستلمة: ${result.received}`
            );

            console.log("Seed Result:", result);

        } catch (error) {
            console.error("Seed Error:", error);

            setMessage(`حصل خطأ: ${error.message}`);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050816] flex items-center justify-center p-6">
            <div className="w-full max-w-md p-8 rounded-2xl bg-[#0B1120] border border-cyan-500/20 text-white shadow-xl">

                <h1 className="text-2xl font-bold mb-3">
                    Falcon Store
                </h1>

                <p className="text-gray-400 text-sm mb-6">
                    Import your products from the frontend to MongoDB.
                </p>

                <div className="mb-6">
                    <p className="text-sm text-gray-300">
                        Total Products
                    </p>

                    <p className="text-3xl font-bold text-cyan-400">
                        {all_products.length}
                    </p>
                </div>

                <button
                    onClick={handleSeed}
                    disabled={loading}
                    className="
                        w-full
                        py-3
                        rounded-xl
                        font-semibold
                        bg-gradient-to-r
                        from-cyan-500
                        to-purple-600
                        hover:opacity-90
                        transition
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                    "
                >
                    {loading
                        ? "Importing Products..."
                        : "Import Products to MongoDB"}
                </button>

                {message && (
                    <p className="mt-5 text-sm text-center text-cyan-300">
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}
