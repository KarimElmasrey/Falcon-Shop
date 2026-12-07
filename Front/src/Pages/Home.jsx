
import { useContext } from "react";

import { ShopContext } from "../Context/ShopContext";

import Hero from "../Components/Home/Hero";
import Categories from "../Components/Home/Categories";
import ProductSection from "../Components/Home/ProductSection";

export default function Home() {

    const {
        allProducts,
        productsLoading,
        productsError,
    } = useContext(ShopContext);

    // أول 8 منتجات
    const newArrivals = allProducts.slice(0, 8);

    // المنتجات من 9 إلى 16
    const bestSellers = allProducts.slice(8, 16);

    return (
        <>
            {/* Hero Section */}
            <section>
                <Hero />
            </section>

            {/* Categories */}
            <Categories />

            {/* Loading State */}
            {productsLoading && (
                <div className="py-16 flex flex-col items-center justify-center text-white">

                    <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin mb-4" />

                    <p className="text-gray-400">
                        Loading Products...
                    </p>

                </div>
            )}

            {/* Error State */}
            {!productsLoading && productsError && (
                <div className="py-16 text-center text-red-400">
                    {productsError}
                </div>
            )}

            {/* Products */}
            {!productsLoading && !productsError && allProducts.length > 0 && (
                <>
                    <ProductSection
                        title="New Arrivals"
                        products={newArrivals}
                        viewAllLink="/shop"
                    />

                    <ProductSection
                        title="Best Sellers"
                        products={bestSellers}
                        viewAllLink="/shop"
                    />
                </>
            )}

            {/* Empty State */}
            {!productsLoading && !productsError && allProducts.length === 0 && (
                <div className="py-16 text-center text-gray-400">
                    No Products Available.
                </div>
            )}

        </>
    );
}
