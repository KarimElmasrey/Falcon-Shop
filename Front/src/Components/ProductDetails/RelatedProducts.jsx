
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import useCart from "../../Hooks/useCart";
import ProductCard from "../Products/ProductCard";

export default function RelatedProducts({ product }) {
    const { allProducts, productsLoading } = useCart();

    if (productsLoading || !product) return null;

    // Get products from the same category
    const relatedProducts = allProducts
        .filter((item) =>
            item.category === product.category &&
            String(item._id) !== String(product._id)
        )
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="mt-20 pb-12">

            {/* Section Header */}
            <div className="flex items-center justify-between mb-8">

                <div>
                    <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
                        You May Also Like
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        Related Products
                    </h2>

                    <p className="text-gray-400 text-sm mt-2">
                        Discover more products from the same category.
                    </p>
                </div>

                <Link
                    to="/shop"
                    className="hidden sm:flex items-center gap-2 text-cyan-400 hover:text-pink-400 transition-colors"
                >
                    View All
                    <ArrowRight size={18} />
                </Link>

            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {relatedProducts.map((item) => (
                    <ProductCard
                        key={item._id}
                        product={item}
                    />
                ))}

            </div>

            {/* Mobile View All */}
            <div className="mt-8 flex justify-center sm:hidden">
                <Link
                    to="/shop"
                    className="flex items-center gap-2 text-cyan-400"
                >
                    View All
                    <ArrowRight size={18} />
                </Link>
            </div>

        </section>
    );
}
