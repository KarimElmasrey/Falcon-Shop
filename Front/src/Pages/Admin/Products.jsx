import { useEffect, useState } from "react";
import AdminSidebar from "../../Components/Admin/AdminSidebar";
import {
  Search,
  Package,
  RefreshCw,
  Filter,
  AlertCircle,
  Menu,
} from "lucide-react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch Products From Backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://falcon-shop-i96s.vercel.app/api/products",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load products");
      }

      // Supports either an array response or an object response
      const productsList = Array.isArray(data)
        ? data
        : data.products || data.data || [];

      setProducts(productsList);

    } catch (error) {
      console.error("Products Error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Load Products When Page Opens
  useEffect(() => {
    fetchProducts();
  }, []);

  // Search and Category Filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#050816] text-white">

        <AdminSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
        />

      <main className="lg:ml-72 min-h-screen p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
              Falcon Store
            </p>
            
            <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex items-center gap-2 mb-6 bg-[#0B1220] border border-slate-700 px-4 py-3 rounded-xl text-cyan-400"
                >
                <Menu size={20} />
                Admin Menu
            </button>

            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Products Management
            </h1>

            <p className="text-slate-400 mt-2">
              Manage all products in your store.
            </p>
          </div>

          <button
            onClick={fetchProducts}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 px-4 py-3 rounded-xl hover:bg-cyan-500/20 transition disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Products
          </button>

        </div>

        {/* Statistics */}
        <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-5 mb-6 flex items-center gap-4">

          <div className="p-3 rounded-xl bg-cyan-400/10 text-cyan-400">
            <Package size={25} />
          </div>

          <div>
            <p className="text-slate-400 text-sm">
              Total Products
            </p>

            <h2 className="text-2xl font-bold">
              {products.length}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-5 mb-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Search */}
            <div className="relative">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                placeholder="Search products by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#050816] border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white outline-none focus:border-cyan-400 transition"
              />

            </div>

            {/* Category Filter */}
            <div className="relative">

              <Filter
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full appearance-none bg-[#050816] border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white outline-none focus:border-cyan-400 transition"
              >
                <option value="All">All Categories</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
                <option value="Accessories">Accessories</option>
              </select>

            </div>

          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-6 flex items-center gap-3">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading ? (

          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mb-4" />

            <p className="text-cyan-400 animate-pulse">
              Loading Products...
            </p>
          </div>

        ) : (

          /* Products Table */
          <div className="bg-[#0B1220] border border-slate-800 rounded-2xl overflow-hidden">

            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                All Products
              </h2>

              <span className="text-sm text-slate-400">
                Showing {filteredProducts.length} of {products.length}
              </span>
            </div>

            {filteredProducts.length === 0 ? (

              <div className="text-center py-16">
                <Package
                  size={42}
                  className="mx-auto text-slate-600 mb-3"
                />

                <p className="text-slate-400">
                  No products found.
                </p>
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full min-w-[750px] text-left">

                  <thead className="bg-slate-900/60 text-slate-400 text-sm">
                    <tr>
                      <th className="p-4">Product</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Brand</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredProducts.map((product) => (

                      <tr
                        key={product._id}
                        className="border-t border-slate-800 hover:bg-slate-900/40 transition"
                      >

                        <td className="p-4">
                          <div className="font-medium text-white max-w-xs">
                            {product.name}
                          </div>

                          <p className="text-xs text-slate-500 mt-1">
                            ID: {product._id}
                          </p>
                        </td>

                        <td className="p-4 text-slate-300">
                          {product.category}
                        </td>

                        <td className="p-4 text-slate-300">
                          {product.brand || "—"}
                        </td>

                        <td className="p-4 font-semibold text-cyan-400">
                          {Number(product.price || 0).toLocaleString()} EGP
                        </td>

                        <td className="p-4">
                          <span className={
                            product.stock > 0
                              ? "text-emerald-400"
                              : "text-red-400"
                          }>
                            {product.stock ?? 0}
                          </span>
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        )}

      </main>
    </div>
  );
};

export default Products;
