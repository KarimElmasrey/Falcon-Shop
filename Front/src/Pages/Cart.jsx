
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import CartItem from "../Components/Cart/CartItem";
import OrderSummary from "../Components/Cart/OrderSummary";
import EmptyCart from "../Components/Cart/EmptyCard";

export default function Cart() {

    const {
        cartItems,
        allProducts,
        productsLoading,
        productsError
    } = useContext(ShopContext);

    // Wait for products to load
    if (productsLoading) {
        return (
            <section className="min-h-screen bg-[#050816] flex items-center justify-center">
                <p className="text-cyan-400 text-xl animate-pulse">
                    Loading Your Cart...
                </p>
            </section>
        );
    }

    // Handle loading errors
    if (productsError) {
        return (
            <section className="min-h-screen bg-[#050816] flex items-center justify-center">
                <p className="text-red-400 text-lg">
                    {productsError}
                </p>
            </section>
        );
    }

    const cartProducts = Object.entries(cartItems)
        .map(([id, quantity]) => {

            const product = allProducts.find(
                item => String(item._id) === String(id)
            );

            if (!product) return null;

            return { product, quantity };

        })
        .filter(Boolean);

    const isCartEmpty = cartProducts.length === 0;

    return (
        <section className="min-h-screen bg-[#050816] py-20">

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-4xl font-bold text-white mb-12">
                    Shopping Cart
                </h1>

                {isCartEmpty ? (

                    <EmptyCart />

                ) : (

                    <div className="grid lg:grid-cols-3 gap-10">

                        <div className="lg:col-span-2 space-y-6">

                            {cartProducts.map(({ product, quantity }) => (

                                <CartItem
                                    key={product._id}
                                    product={product}
                                    quantity={quantity}
                                />

                            ))}

                        </div>

                        <OrderSummary />

                    </div>

                )}

            </div>

        </section>
    );
}
