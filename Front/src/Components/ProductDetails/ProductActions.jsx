
import { useNavigate } from "react-router-dom";
import useCart from "../../Hooks/useCart";
import AddToCartButton from "../Cart/AddToCartButton";

export default function ProductActions({
    product,
    quantity,
    setQuantity,
}) {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const stock = Number(product.stock) || 0;
    const outOfStock = stock <= 0;

    // Buy Now
    const handleBuyNow = () => {
        if (outOfStock) return;

        addToCart(product._id, quantity);
        navigate("/cart");
    };

    return (
        <div className="mt-10">

            <h3 className="text-white font-semibold mb-3">
                Quantity
            </h3>

            <div className="flex items-center gap-4 mb-8">

                {/* Decrease Quantity */}
                <button
                    type="button"
                    disabled={outOfStock || quantity <= 1}
                    onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    className="
                        w-10 h-10 rounded-lg
                        bg-[#0B1120]
                        border border-cyan-500/10
                        hover:bg-cyan-500 transition
                        disabled:opacity-40
                        disabled:cursor-not-allowed
                    "
                >
                    -
                </button>

                {/* Current Quantity */}
                <span className="w-10 text-center text-xl font-bold">
                    {outOfStock ? 0 : quantity}
                </span>

                {/* Increase Quantity */}
                <button
                    type="button"
                    disabled={outOfStock || quantity >= stock}
                    onClick={() =>
                        setQuantity((prev) =>
                            Math.min(stock, prev + 1)
                        )
                    }
                    className="
                        w-10 h-10 rounded-lg
                        bg-[#0B1120]
                        border border-cyan-500/10
                        hover:bg-cyan-500 transition
                        disabled:opacity-40
                        disabled:cursor-not-allowed
                    "
                >
                    +
                </button>

            </div>

            <div className="flex gap-4">

                <AddToCartButton
                    product={product}
                    quantity={quantity}
                />

                <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={outOfStock}
                    className="
                        flex-1 py-3 rounded-xl
                        border border-cyan-500
                        text-cyan-400
                        hover:bg-cyan-500/10
                        transition
                        disabled:opacity-40
                        disabled:cursor-not-allowed
                    "
                >
                    {outOfStock ? "Out Of Stock" : "Buy Now"}
                </button>

            </div>

        </div>
    );
}
