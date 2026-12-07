
export default function ProductPrice({ product }) {

    const hasDiscount =
        product.oldPrice != null &&
        product.oldPrice > product.price;

    const discount = hasDiscount
        ? product.oldPrice - product.price
        : 0;

    const discountPercentage = hasDiscount
        ? Math.round((discount / product.oldPrice) * 100)
        : 0;

    return (
        <div className="mt-8">

            <div className="flex items-center gap-4">

                {/* Current Price */}
                <span
                    className="
                        text-4xl
                        font-bold
                        text-cyan-400
                    "
                >
                    ${product.price}
                </span>

                {/* Old Price */}
                {hasDiscount && (
                    <span
                        className="
                            text-xl
                            line-through
                            text-gray-500
                        "
                    >
                        ${product.oldPrice}
                    </span>
                )}

            </div>

            {/* Discount Information */}
            {hasDiscount && (
                <p
                    className="
                        mt-3
                        text-green-400
                        font-medium
                    "
                >
                    You Save ${discount}
                    ({discountPercentage}% OFF)
                </p>
            )}

        </div>
    );
}
