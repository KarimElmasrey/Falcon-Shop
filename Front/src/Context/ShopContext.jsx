
import { createContext, useEffect, useState } from "react";
import API_URL from "../config/api";
import { useAuth } from "./AuthContext";

// Create Context
// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {

    // ==============================
    // Authentication
    // ==============================

    const { user, loading: authLoading } = useAuth();

    // Support both possible ID fields
    const userId = user?._id || user?.id || null;

    // Separate storage for every user and guests
    const storageKey = userId ? String(userId) : "guest";

    // ==============================
    // Cart & Favorites State
    // ==============================

    const [cartItems, setCartItems] = useState({});
    const [favorites, setFavorites] = useState([]);

    // Tracks which account's data is currently loaded
    const [activeStorageKey, setActiveStorageKey] = useState(null);

    // ==============================
    // Products State (MongoDB)
    // ==============================

    const [allProducts, setAllProducts] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [productsError, setProductsError] = useState("");

    // ==============================
    // Load Cart & Favorites per User
    // ==============================

    useEffect(() => {
        if (authLoading) return;

        try {
            const savedCart = localStorage.getItem(
                `cartItems_${storageKey}`
            );

            const savedFavorites = localStorage.getItem(
                `favorites_${storageKey}`
            );

            setCartItems(
                savedCart ? JSON.parse(savedCart) : {}
            );

            setFavorites(
                savedFavorites ? JSON.parse(savedFavorites) : []
            );

        } catch (error) {
            console.error("Storage Loading Error:", error);

            setCartItems({});
            setFavorites([]);
        }

        setActiveStorageKey(storageKey);

    }, [authLoading, storageKey]);

    // ==============================
    // Save Cart & Favorites per User
    // ==============================

    useEffect(() => {
        // Prevent saving before the correct user's data is loaded
        if (authLoading || activeStorageKey !== storageKey) return;

        localStorage.setItem(
            `cartItems_${storageKey}`,
            JSON.stringify(cartItems)
        );

        localStorage.setItem(
            `favorites_${storageKey}`,
            JSON.stringify(favorites)
        );

    }, [
        cartItems,
        favorites,
        authLoading,
        storageKey,
        activeStorageKey
    ]);

    // ==============================
    // Fetch Products from Backend
    // ==============================

    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setProductsLoading(true);
                setProductsError("");

                const response = await fetch(
                    `${API_URL}/products`,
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

    const addToFavorites = (id) => {
        setFavorites((prev) => {
            if (prev.includes(id)) {
                return prev;
            }

            return [...prev, id];
        });
    };

    const removeFromFavorites = (id) => {
        setFavorites((prev) =>
            prev.filter((item) => item !== id)
        );
    };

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