import { useState } from "react";
import { useParams } from "react-router-dom";
import useCart from "../Hooks/useCart";

import ProductGallery from "../Components/ProductDetails/ProductGallery";
import ProductInfo from "../Components/ProductDetails/ProductInfo";
import ProductPrice from "../Components/ProductDetails/ProductPrice";
import ProductActions from "../Components/ProductDetails/ProductActions";
import ProductTabs from "../Components/ProductDetails/ProductTabs";
import RelatedProducts from "../Components/ProductDetails/RelatedProducts";

export default function Product() {
    const { productId } = useParams();
    const { allProducts, productsLoading, productsError } = useCart();

    const product = allProducts.find(
        (item) => String(item._id) === String(productId)
    );

    if (productsLoading) {
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center text-cyan-400">
                Loading Product...
            </div>
        );
    }

    if (productsError) {
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center text-red-400">
                {productsError}
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white">
                Product Not Found
            </div>
        );
    }

    return <ProductDetails key={product._id} product={product} />;
}

function ProductDetails({ product }) {
    const [quantity, setQuantity] = useState(1);

    return (
        <section className="min-h-screen bg-[#050816] text-white py-12">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-12">
                    <ProductGallery product={product} />

                    <div>
                        <ProductInfo product={product} />

                        <ProductPrice product={product} />

                        <ProductActions
                            product={product}
                            quantity={quantity}
                            setQuantity={setQuantity}
                        />
                    </div>
                </div>

                <ProductTabs product={product} />

                <RelatedProducts product={product} />

            </div>
        </section>
    );
}