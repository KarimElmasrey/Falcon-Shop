
import { useContext } from "react";
import { Trash2, Plus, Minus } from "lucide-react";
import { ShopContext } from "../../Context/ShopContext";

export default function CartItem({ product, quantity }) {

    const { addToCart, removeFromCart } = useContext(ShopContext);

    const handleIncrease = () => {
        addToCart(product._id);
    };

    const handleDecrease = () => {
        removeFromCart(product._id);
    };

    const handleRemove = () => {
        removeFromCart(product._id, true);
    };

    return (
        <div className="
            flex flex-col sm:flex-row
            items-center gap-5
            bg-[#0B1220]
            border border-cyan-500/10
            rounded-2xl p-5
        ">

            <img
                src={product.image}
                alt={product.name}
                className="w-28 h-28 object-cover rounded-xl"
            />

            <div className="flex-1 w-full">

                <h3 className="text-white font-bold text-lg">
                    {product.name}
                </h3>

                <p className="text-cyan-400 mt-2">
                    {product.price} EGP
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 mt-5">

                    <button
                        onClick={handleDecrease}
                        disabled={quantity <= 1}
                        className="
                            p-2 rounded-lg
                            bg-slate-800 text-white
                            hover:bg-cyan-500
                            disabled:opacity-40
                            disabled:cursor-not-allowed
                            transition
                        "
                    >
                        <Minus size={16} />
                    </button>

                    <span className="text-white font-semibold min-w-6 text-center">
                        {quantity}
                    </span>

                    <button
                        onClick={handleIncrease}
                        disabled={product.stock > 0 && quantity >= product.stock}
                        className="
                            p-2 rounded-lg
                            bg-slate-800 text-white
                            hover:bg-cyan-500
                            disabled:opacity-40
                            disabled:cursor-not-allowed
                            transition
                        "
                    >
                        <Plus size={16} />
                    </button>

                </div>

            </div>

            <div className="
                flex sm:flex-col
                items-center sm:items-end
                justify-between
                w-full sm:w-auto
                gap-4
            ">

                <button
                    onClick={handleRemove}
                    className="text-red-500 hover:text-red-400 transition"
                    title="Remove Product"
                >
                    <Trash2 size={22} />
                </button>

                <p className="text-white font-bold whitespace-nowrap">
                    {(product.price * quantity).toFixed(2)} EGP
                </p>

            </div>

        </div>
    );
}
