
import { useState } from "react";

export default function ProductTabs({ product }) {

    const [activeTab, setActiveTab] = useState("description");

    const tabs = [
        { id: "description", label: "Description" },
        { id: "information", label: "Additional Information" },
        { id: "reviews", label: "Reviews" },
    ];

    return (
        <section className="mt-16">

            {/* Tabs Navigation */}
            <div className="
                flex flex-wrap gap-8
                border-b border-cyan-500/20
            ">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                            pb-4
                            font-semibold
                            transition-all
                            duration-300
                            border-b-2
                            ${
                                activeTab === tab.id
                                    ? "text-cyan-400 border-cyan-400"
                                    : "text-gray-400 border-transparent hover:text-white"
                            }
                        `}
                    >
                        {tab.label}

                        {tab.id === "reviews" && (
                            <span className="ml-2 text-xs">
                                ({product.reviews || 0})
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Tabs Content */}
            <div className="
                mt-8
                p-6 md:p-8
                rounded-2xl
                bg-[#0B1120]
                border border-cyan-500/10
                min-h-[200px]
            ">

                {/* Description */}
                {activeTab === "description" && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">
                            Product Description
                        </h3>

                        <p className="text-gray-300 leading-8">
                            {product.description || "No description available."}
                        </p>
                    </div>
                )}

                {/* Additional Information */}
                {activeTab === "information" && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">
                            Product Information
                        </h3>

                        <div className="space-y-5">

                            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                                <span className="text-gray-400">Category</span>
                                <span className="text-white font-medium">
                                    {product.category || "Not specified"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                                <span className="text-gray-400">Brand</span>
                                <span className="text-white font-medium">
                                    {product.brand || "Not specified"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                                <span className="text-gray-400">Stock</span>
                                <span className={`font-medium ${
                                    product.stock > 0
                                        ? "text-green-400"
                                        : "text-red-400"
                                }`}>
                                    {product.stock > 0
                                        ? `${product.stock} Available`
                                        : "Out Of Stock"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-gray-400">Product ID</span>
                                <span className="text-cyan-400 font-medium">
                                    #{product._id}
                                </span>
                            </div>

                        </div>
                    </div>
                )}

                {/* Reviews */}
                {activeTab === "reviews" && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">
                            Customer Reviews
                        </h3>

                        <div className="flex flex-wrap items-center gap-6">

                            <div>
                                <p className="text-4xl font-bold text-cyan-400">
                                    {Number(product.rating || 0).toFixed(1)}
                                    <span className="text-lg text-gray-400"> / 5</span>
                                </p>

                                <p className="text-gray-400 text-sm mt-2">
                                    Average Rating
                                </p>
                            </div>

                            <div className="h-14 w-px bg-white/10" />

                            <div>
                                <p className="text-3xl font-bold text-white">
                                    {product.reviews || 0}
                                </p>

                                <p className="text-gray-400 text-sm mt-2">
                                    Total Reviews
                                </p>
                            </div>

                        </div>

                        {(!product.reviews || product.reviews === 0) && (
                            <p className="mt-8 text-gray-400">
                                No customer reviews yet.
                            </p>
                        )}

                    </div>
                )}

            </div>

        </section>
    );
}
