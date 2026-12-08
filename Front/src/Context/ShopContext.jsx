
import { createContext, useEffect, useState } from "react";

// Create Context
// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {

    // ==============================
    // Cart State
    // ==============================

    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem("cartItems");
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });

    // ==============================
    // Favorites State
    // ==============================

    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem("favorites");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // ==============================
    // Products State (MongoDB)
    // ==============================

    const [allProducts, setAllProducts] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [productsError, setProductsError] = useState("");

    // Fetch Products from Backend
    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setProductsLoading(true);
                setProductsError("");

                const response = await fetch(
                    "https://falcon-shop-i96s.vercel.app/api/products",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                if (!data.success) {
                    throw new Error(
                        data.message || "Could not load products"
                    );
                }

                setAllProducts(data.products);

            } catch (error) {
                if (error.name === "AbortError") return;

                console.error("Products Fetch Error:", error);

                setProductsError(
                    "Unable to load products. Please try again."
                );

            } finally {
                if (!controller.signal.aborted) {
                    setProductsLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            controller.abort();
        };

    }, []);

    // ==============================
    // Save Cart & Favorites
    // ==============================

    useEffect(() => {
        localStorage.setItem(
            "cartItems",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);

    // ==============================
    // Cart Animation
    // ==============================

    const [cartAnimation, setCartAnimation] = useState(false);

    // Add Product to Cart
    const addToCart = (id, quantity = 1) => {
        setCartItems((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + quantity,
        }));

        setCartAnimation(true);

        setTimeout(() => {
            setCartAnimation(false);
        }, 300);
    };

    // Remove Product from Cart
    const removeFromCart = (id, removeAll = false) => {
        setCartItems((prev) => {
            const updated = { ...prev };

            if (removeAll || updated[id] === 1) {
                delete updated[id];
            } else {
                updated[id] -= 1;
            }

            return updated;
        });
    };

    // Clear Entire Cart
    const clearCart = () => {
        setCartItems({});
    };

    // ==============================
    // Favorites Functions
    // ==============================

    // Add Product to Favorites
    const addToFavorites = (id) => {
        setFavorites((prev) => {
            if (prev.includes(id)) {
                return prev;
            }

            return [...prev, id];
        });
    };

    // Remove Product from Favorites
    const removeFromFavorites = (id) => {
        setFavorites((prev) =>
            prev.filter((item) => item !== id)
        );
    };

    // Check if Product is Favorite
    const isFavorite = (id) => {
        return favorites.includes(id);
    };

    // ==============================
    // Cart Total
    // ==============================

    const getTotalCartAmount = () => {
        return Object.entries(cartItems).reduce(
            (total, [id, qty]) => {
                const product = allProducts.find(
                    (p) => String(p._id) === String(id)
                );

                return total + (
                    product ? product.price * qty : 0
                );
            },
            0
        );
    };

    // ==============================
    // Context Values
    // ==============================

    const contextValue = {
        allProducts,
        productsLoading,
        productsError,

        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getTotalCartAmount,

        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,

        cartAnimation,
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
