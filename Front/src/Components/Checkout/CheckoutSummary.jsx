
export default function CheckoutSummary({ cartProducts, subtotal }) {

    const shipping = 0;
    const total = subtotal + shipping;

    return (
        <div className="
            bg-[#0B1220]
            border border-cyan-500/10
            rounded-2xl p-6
            h-fit sticky top-24
        ">

            <h2 className="text-2xl font-bold text-white mb-6">
                Order Summary
            </h2>

            <div className="space-y-5 max-h-80 overflow-y-auto pr-2">

                {cartProducts.map(({ product, quantity }) => (
                    <div key={product._id} className="flex gap-4">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                        />

                        <div className="flex-1 min-w-0">
                            <h3 className="text-white text-sm font-semibold line-clamp-2">
                                {product.name}
                            </h3>

                            <p className="text-gray-400 text-sm mt-1">
                                Qty: {quantity}
                            </p>
                        </div>

                        <p className="text-cyan-400 text-sm font-semibold whitespace-nowrap">
                            {(product.price * quantity).toFixed(2)} EGP
                        </p>

                    </div>
                ))}

            </div>

            <div className="border-t border-cyan-500/10 my-6" />

            <div className="space-y-4">

                <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-white">
                        {subtotal.toFixed(2)} EGP
                    </span>
                </div>

                <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                </div>

                <div className="border-t border-cyan-500/10 pt-4 flex justify-between">
                    <span className="text-white font-bold text-lg">
                        Total
                    </span>

                    <span className="text-cyan-400 font-bold text-xl">
                        {total.toFixed(2)} EGP
                    </span>
                </div>

            </div>

            <p className="text-gray-500 text-xs mt-5">
                Shipping is currently set to free. We can configure delivery fees later.
            </p>

        </div>
    );
}
