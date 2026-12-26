
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";
import API_URL from "../config/api";
import { ShopContext } from "../Context/ShopContext";

import ShippingForm from "../Components/Checkout/ShippingForm";
import CheckoutSummary from "../Components/Checkout/CheckoutSummary";

export default function Checkout() {

    const {
        cartItems,
        allProducts,
        getTotalCartAmount,
        productsLoading,
        productsError,
        clearCart
    } = useContext(ShopContext);

    // Shipping Form Data
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        governorate: "",
        city: "",
        address: "",
        notes: ""
    });

    // Submission State
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [order, setOrder] = useState(null);

    // Handle Form Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Get Cart Products
    const cartProducts = Object.entries(cartItems)
        .map(([id, quantity]) => {

            const product = allProducts.find(
                item => String(item._id) === String(id)
            );

            return product ? { product, quantity } : null;

        })
        .filter(Boolean);

    // Submit Order
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setMessage("");

        try {

            // Prepare Order Data
            const orderPayload = {

                items: cartProducts.map(({ product, quantity }) => ({
                    productId: String(product._id),
                    quantity
                })),

                shippingAddress: formData

            };

            // Send Order to Backend
            const response = await fetch(
                `${API_URL}/orders`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(orderPayload)
                }
            );

            const data = await response.json();

            // Handle Backend Errors
            if (!response.ok || !data.success) {

                throw new Error(
                    data.message || "Failed to create your order."
                );

            }

            // Save Order Response
            setOrder(data.order);

            // Clear Cart Only After Successful Order
            clearCart();

        } catch (error) {

            console.error("Checkout Error:", error);

            setMessage(
                error.message || "Something went wrong. Please try again."
            );

        } finally {

            setIsSubmitting(false);

        }

    };

    // Loading State
    if (productsLoading) {
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center">
                <p className="text-cyan-400 animate-pulse">
                    Loading Checkout...
                </p>
            </div>
        );
    }

    // Products Error
    if (productsError) {
        return (
            <div className="min-h-screen bg-[#050816] flex items-center justify-center">
                <p className="text-red-400">{productsError}</p>
            </div>
        );
    }

    // Order Success Screen
    if (order) {
        return (
            <section className="min-h-screen bg-[#050816] flex items-center justify-center px-6 py-16">

                <div className="max-w-xl w-full text-center bg-[#0B1120] border border-cyan-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl">

                    <div className="flex justify-center mb-6">
                        <div className="w-20 h-20 rounded-full bg-cyan-500/10 flex items-center justify-center">
                            <CheckCircle
                                size={48}
                                className="text-cyan-400"
                            />
                        </div>
                    </div>

                    <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold mb-3">
                        Order Completed
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Thank You!
                    </h1>

                    <p className="text-gray-400 leading-relaxed mb-8">
                        Your order has been placed successfully.
                        We will contact you soon to confirm your order.
                    </p>

                    <div className="bg-[#050816] rounded-2xl p-5 mb-8">

                        <div className="flex items-center justify-center gap-2 text-gray-400 mb-2">
                            <Package size={18} />
                            <span>Order Number</span>
                        </div>

                        <p className="text-cyan-400 font-bold text-lg break-all">
                            {order._id}
                        </p>

                        <p className="text-white font-semibold mt-4">
                            Total: {order.totalAmount} EGP
                        </p>

                        <p className="text-gray-500 text-sm mt-2">
                            Payment Method: Cash on Delivery
                        </p>

                    </div>

                    <Link
                        to="/shop"
                        className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 text-white font-bold px-6 py-4 rounded-xl transition"
                    >
                        <ShoppingBag size={20} />
                        Continue Shopping
                    </Link>

                </div>

            </section>
        );
    }

    // Empty Cart
    if (cartProducts.length === 0) {
        return (
            <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center text-center px-6">

                <h2 className="text-3xl font-bold text-white mb-4">
                    Your Cart is Empty
                </h2>

                <p className="text-gray-400 mb-6">
                    Add some products before proceeding to checkout.
                </p>

                <Link
                    to="/shop"
                    className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl transition"
                >
                    Continue Shopping
                </Link>

            </div>
        );
    }

    return (
        <section className="min-h-screen bg-[#050816] py-16">

            <div className="max-w-7xl mx-auto px-6">

                {/* Page Header */}

                <div className="mb-10">

                    <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold mb-2">
                        Almost There
                    </p>

                    <h1 className="text-4xl font-bold text-white">
                        Checkout
                    </h1>

                    <p className="text-gray-400 mt-3">
                        Complete your details to place your order.
                    </p>

                </div>

                {/* Checkout Form */}

                <form onSubmit={handleSubmit}>

                    <div className="grid lg:grid-cols-3 gap-8">

                        <div className="lg:col-span-2">

                            <ShippingForm
                                formData={formData}
                                handleChange={handleChange}
                            />

                        </div>

                        <CheckoutSummary
                            cartProducts={cartProducts}
                            subtotal={getTotalCartAmount()}
                        />

                    </div>

                    {/* Form Actions */}

                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-between items-center">

                        <Link
                            to="/cart"
                            className="text-gray-400 hover:text-cyan-400 transition"
                        >
                            ← Back to Cart
                        </Link>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="
                                w-full sm:w-auto
                                px-10 py-4
                                rounded-xl
                                bg-gradient-to-r from-cyan-500 to-purple-600
                                hover:opacity-90
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                text-white font-bold
                                transition duration-300
                                hover:scale-[1.02]
                            "
                        >
                            {isSubmitting
                                ? "Placing Your Order..."
                                : "Place Order"
                            }
                        </button>

                    </div>

                    {/* Error Message */}

                    {message && (
                        <p className="mt-5 text-center text-red-400">
                            {message}
                        </p>
                    )}

                </form>

            </div>

        </section>
    );
}
