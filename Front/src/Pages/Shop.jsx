
import { useState, useEffect } from "react";

import useCart from "../Hooks/useCart";

import SearchBar from "../Components/Shop/SearchBar";
import SortDropdown from "../Components/Shop/SortDropdown";
import ProductGrid from "../Components/Shop/ProductGrid";
import FilterSidebar from "../Components/Shop/FilterSidebar";

export default function Shop() {

    // Products from MongoDB + Loading + Error
    const {
        allProducts,
        productsLoading,
        productsError,
    } = useCart();

    // ==============================
    // Filter Options
    // ==============================

    const categoryOptions = [
        {
            label: "All",
            value: "",
        },
        ...[...new Set(allProducts.map((product) => product.category))].map(
            (category) => ({
                label: category,
                value: category,
            })
        ),
    ];

    const brandOptions = [
        {
            label: "All",
            value: "",
        },
        ...[
            ...new Set(
                allProducts.map((product) => product.brand).filter(Boolean)
            ),
        ].map((brand) => ({
            label: brand,
            value: brand,
        })),
    ];

    // ==============================
    // Price Range
    // ==============================

    const minPrice =
        allProducts.length > 0
            ? Math.min(...allProducts.map((product) => product.price))
            : 0;

    const maxPrice =
        allProducts.length > 0
            ? Math.max(...allProducts.map((product) => product.price))
            : 0;

    // ==============================
    // States
    // ==============================

    const [filters, setFilters] = useState({
        category: "",
        brand: "",
        selectedMinPrice: 0,
        selectedMaxPrice: 0,
    });

    const [showFilters, setShowFilters] = useState(false);

    const [searchTerm, setSearchTerm] = useState("");

    const [sortBy, setSortBy] = useState("default");

    // Update Price Filters after loading products
    useEffect(() => {

        if (allProducts.length === 0) return;

        setFilters((prev) => ({
            ...prev,
            selectedMinPrice: minPrice,
            selectedMaxPrice: maxPrice,
        }));

    }, [minPrice, maxPrice, allProducts.length]);

    // ==============================
    // Filter Products
    // ==============================

    const filteredProducts = allProducts.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            !filters.category || product.category === filters.category;

        const matchesBrand =
            !filters.brand || product.brand === filters.brand;

        const matchesPrice =
            product.price >= filters.selectedMinPrice &&
            product.price <= filters.selectedMaxPrice;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesBrand &&
            matchesPrice
        );

    });

    // ==============================
    // Sort Products
    // ==============================

    const sortedProducts = [...filteredProducts];

    switch (sortBy) {

        case "low":
            sortedProducts.sort((a, b) => a.price - b.price);
            break;

        case "high":
            sortedProducts.sort((a, b) => b.price - a.price);
            break;

        case "rating":
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;

        default:
            break;
    }

    // ==============================
    // Loading State
    // ==============================

    if (productsLoading) {
        return (
            <section className="min-h-[70vh] flex flex-col items-center justify-center bg-[#050816] text-white">

                <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin mb-5" />

                <h2 className="text-xl font-semibold">
                    Loading Products...
                </h2>

                <p className="text-gray-400 text-sm mt-2">
                    Please wait while we fetch our products.
                </p>

            </section>
        );
    }

    // ==============================
    // Error State
    // ==============================

    if (productsError) {
        return (
            <section className="min-h-[70vh] flex flex-col items-center justify-center bg-[#050816] text-white px-5 text-center">

                <h2 className="text-2xl font-bold text-red-400 mb-3">
                    Something Went Wrong!
                </h2>

                <p className="text-gray-400 max-w-md">
                    {productsError}
                </p>

                <p className="text-sm text-gray-500 mt-4">
                    Please make sure the Backend server is running.
                </p>

            </section>
        );
    }

    // ==============================
    // Main Shop UI
    // ==============================

    return (
        <section className="w-full max-w-screen-2xl mx-auto px-3 sm:px-4 md:px-6 py-6 md:py-10 pb-24 overflow-x-clip">

            {/* Header */}

            <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">

                <SearchBar
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="flex items-center gap-3">

                    {/* Mobile Filters Button */}

                    <button
                        type="button"
                        onClick={() => setShowFilters((prev) => !prev)}
                        className="md:hidden flex-1 px-4 py-2.5 rounded-xl bg-slate-800 border border-cyan-500/40 text-white text-sm font-semibold active:scale-95 transition"
                    >
                        {showFilters ? "Hide Filters ✕" : "Filters ☰"}
                    </button>

                    {/* Sorting */}

                    <div className="flex-1 min-w-0 md:flex-none md:w-52">

                        <SortDropdown
                            value={sortBy}
                            onChange={setSortBy}
                        />

                    </div>

                </div>

            </div>

            {/* Sidebar + Products */}

            <div className="mt-6 md:mt-10 flex flex-col md:flex-row gap-6 md:gap-8">

                {/* Filters Sidebar */}

                <div
                    className={`${
                        showFilters ? "block" : "hidden"
                    } md:block w-full md:w-auto shrink-0`}
                >

                    <FilterSidebar
                        filters={filters}
                        setFilters={setFilters}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        categoryOptions={categoryOptions}
                        brandOptions={brandOptions}
                    />

                </div>

                {/* Products */}

                <div className="flex-1 min-w-0">

                    {sortedProducts.length > 0 ? (

                        <ProductGrid products={sortedProducts} />

                    ) : (

                        <div className="min-h-[300px] flex flex-col items-center justify-center text-center bg-[#0B1120] rounded-2xl border border-white/5 p-6">

                            <h2 className="text-xl font-bold text-white mb-2">
                                No Products Found
                            </h2>

                            <p className="text-gray-400 text-sm">
                                Try changing your search or filters.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </section>
    );
}
