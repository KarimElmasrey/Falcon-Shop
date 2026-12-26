import { useEffect, useState } from "react";
import API_URL from "../../config/api";

import {
  Search,
  Package,
  RefreshCw,
  Filter,
  AlertCircle,
  Menu,
  Plus,
  X,
  Image,
  Save,
  Loader2,
  CheckCircle,
  Pencil,
  Trash2,
} from "lucide-react";

import AdminSidebar from "../../Components/Admin/AdminSidebar";

const initialForm = {
  name: "",
  description: "",
  image: "",
  images: "",
  price: "",
  oldPrice: "",
  discount: "",
  category: "Men",
  brand: "",
  stock: "",
  rating: "0",
  reviews: "0",
  featured: false,
  isNewArrival: false,
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");

  // Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/products`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load products");
      }

      setProducts(data.products || []);

    } catch (error) {
      console.error("Products Error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Form Inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Close Modal
  const closeModal = () => {
    if (saving) return;

    setIsModalOpen(false);
    setForm(initialForm);
    setEditingProduct(null);
    setFormError("");
  };

  // Open modal with the selected product data
  const handleEdit = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name || "",
      description: product.description || "",
      image: product.image || "",
      images: Array.isArray(product.images)
        ? product.images.join(", ")
        : "",
      price: String(product.price ?? ""),
      oldPrice: product.oldPrice != null ? String(product.oldPrice) : "",
      discount: String(product.discount ?? ""),
      category: product.category || "Men",
      brand: product.brand || "",
      stock: String(product.stock ?? 0),
      rating: String(product.rating ?? 0),
      reviews: String(product.reviews ?? 0),
      featured: Boolean(product.featured),
      isNewArrival: Boolean(product.isNewArrival),
    });

    setFormError("");
    setSuccessMessage("");
    setIsModalOpen(true);
  };

  // Create or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");
    setSuccessMessage("");

    if (!form.name.trim() || form.price === "" || form.stock === "") {
      setFormError("Please fill in the required fields.");
      return;
    }

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!Number.isFinite(price) || price < 0) {
      setFormError("Please enter a valid price.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setFormError("Stock must be a valid non-negative whole number.");
      return;
    }

    if (form.oldPrice && Number(form.oldPrice) < 0) {
      setFormError("Old price cannot be negative.");
      return;
    }

    if (form.discount && (
      !Number.isFinite(Number(form.discount)) ||
      Number(form.discount) < 0 ||
      Number(form.discount) > 100
    )) {
      setFormError("Discount must be between 0 and 100.");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        name: form.name.trim(),
        description: form.description.trim(),
        image: form.image.trim(),
        images: form.images
          .split(",")
          .map((url) => url.trim())
          .filter(Boolean),
        price,
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        discount: form.discount ? Number(form.discount) : 0,
        category: form.category,
        brand: form.brand.trim(),
        stock,
        rating: Number(form.rating) || 0,
        reviews: Number(form.reviews) || 0,
        featured: form.featured,
        isNewArrival: form.isNewArrival,
      };

      const isEditing = Boolean(editingProduct);

      const response = await fetch(
        isEditing
          ? `${API_URL}/products/${editingProduct._id}`
          : `${API_URL}/products`,
        {
        method: isEditing ? "PUT" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create product");
      }

      if (isEditing) {
        setProducts((prev) =>
          prev.map((item) =>
            item._id === data.product._id ? data.product : item
          )
        );
        setSuccessMessage("Product updated successfully!");
      } else {
        setProducts((prev) => [data.product, ...prev]);
        setSuccessMessage("Product added successfully!");
      }

      setForm(initialForm);
      setEditingProduct(null);
      setIsModalOpen(false);

    } catch (error) {
      console.error("Save Product Error:", error);
      setFormError(error.message);

    } finally {
      setSaving(false);
    }
  };

  // Delete Product
  const handleDelete = async (product) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${product.name}"?`
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `${API_URL}/products/${product._id}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to delete product");
    }

    setProducts((prevProducts) =>
      prevProducts.filter((item) => item._id !== product._id)
    );

    setSuccessMessage("Product deleted successfully!");

  } catch (error) {
    console.error("Delete Product Error:", error);
    setError(error.message);
  }
};

  // Search and Filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Reusable Input Style
  const inputStyle =
    "w-full bg-[#050816] border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400 transition placeholder:text-slate-600";

  const labelStyle = "block text-sm text-slate-300 mb-2";

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="lg:ml-72 min-h-screen p-5 md:p-8">

        {/* Mobile Menu */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden flex items-center gap-2 mb-6 bg-[#0B1220] border border-slate-700 px-4 py-3 rounded-xl text-cyan-400"
        >
          <Menu size={20} />
          Admin Menu
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
              Falcon Store
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Products Management
            </h1>

            <p className="text-slate-400 mt-2">
              Manage all products in your store.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={fetchProducts}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-[#0B1220] border border-slate-700 text-slate-300 px-4 py-3 rounded-xl hover:border-cyan-400 transition"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              onClick={() => {
                setEditingProduct(null);
                setForm(initialForm);
                setFormError("");
                setIsModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition"
            >
              <Plus size={19} />
              Add Product
            </button>

          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl mb-6">
            <CheckCircle size={20} />
            {successMessage}
            <button
              onClick={() => setSuccessMessage("")}
              className="ml-auto"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Total Products */}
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
                className={`${inputStyle} pl-11`}
              />
            </div>

            <div className="relative">
              <Filter
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`${inputStyle} appearance-none pl-11`}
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

        {/* Products Table */}
        {loading ? (

          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-cyan-400 animate-spin mb-4" />
            <p className="text-cyan-400">Loading Products...</p>
          </div>

        ) : (

          <div className="bg-[#0B1220] border border-slate-800 rounded-2xl overflow-hidden">

            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold">All Products</h2>

              <span className="text-sm text-slate-400">
                Showing {filteredProducts.length} of {products.length}
              </span>
            </div>

            {filteredProducts.length === 0 ? (

              <div className="text-center py-16">
                <Package size={42} className="mx-auto text-slate-600 mb-3" />
                <p className="text-slate-400">No products found.</p>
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
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr
                        key={product._id}
                        className="border-t border-slate-800 hover:bg-slate-900/40 transition"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image || "https://placehold.co/60x60?text=No+Image"}
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover bg-slate-800"
                            />

                            <div>
                              <p className="font-medium text-white max-w-xs line-clamp-2">
                                {product.name}
                              </p>

                              <p className="text-xs text-slate-500 mt-1">
                                ID: {product._id}
                              </p>
                            </div>
                          </div>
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

                        <td className="p-4">
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition"
                            title="Edit product"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>
                        </td>
                        <td className="p-2">
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition"
                            title="Delete product"
                          >
                            <Trash2 size={18} />
                            Delete
                          </button>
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

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0B1220] border border-slate-700 rounded-2xl shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#0B1220] border-b border-slate-800 p-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl md:text-2xl font-bold">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  {editingProduct
                    ? "Update the product information below."
                    : "Enter the product information below."}
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 md:p-7 space-y-6">

              {/* Basic Information */}
              <section>
                <h3 className="text-cyan-400 font-semibold mb-4">
                  Basic Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div className="md:col-span-2">
                    <label className={labelStyle}>
                      Product Name *
                    </label>

                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter product name"
                      className={inputStyle}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelStyle}>
                      Description
                    </label>

                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Describe your product..."
                      className={`${inputStyle} resize-none`}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Category *
                    </label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Kids">Kids</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelStyle}>Brand</label>

                    <input
                      name="brand"
                      value={form.brand}
                      onChange={handleChange}
                      placeholder="Nike, Adidas, Puma..."
                      className={inputStyle}
                    />
                  </div>

                </div>
              </section>

              {/* Pricing and Stock */}
              <section>
                <h3 className="text-cyan-400 font-semibold mb-4">
                  Pricing & Inventory
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                  <div>
                    <label className={labelStyle}>Price (EGP) *</label>

                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      required
                      placeholder="0"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Old Price</label>

                    <input
                      type="number"
                      name="oldPrice"
                      value={form.oldPrice}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      placeholder="0"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Discount (%)</label>

                    <input
                      type="number"
                      name="discount"
                      value={form.discount}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      placeholder="0"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Stock Quantity *</label>

                    <input
                      type="number"
                      name="stock"
                      value={form.stock}
                      onChange={handleChange}
                      min="0"
                      step="1"
                      required
                      placeholder="0"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Rating</label>

                    <input
                      type="number"
                      name="rating"
                      value={form.rating}
                      onChange={handleChange}
                      min="0"
                      max="5"
                      step="0.1"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Reviews Count</label>

                    <input
                      type="number"
                      name="reviews"
                      value={form.reviews}
                      onChange={handleChange}
                      min="0"
                      step="1"
                      className={inputStyle}
                    />
                  </div>

                </div>
              </section>

              {/* Images */}
              <section>
                <h3 className="text-cyan-400 font-semibold mb-4 flex items-center gap-2">
                  <Image size={18} />
                  Product Images
                </h3>

                <div className="space-y-5">

                  <div>
                    <label className={labelStyle}>
                      Main Image URL
                    </label>

                    <input
                      name="image"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="https://example.com/product.jpg"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Additional Images URLs
                    </label>

                    <textarea
                      name="images"
                      value={form.images}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Paste image URLs separated by commas"
                      className={`${inputStyle} resize-none`}
                    />

                    <p className="text-xs text-slate-500 mt-2">
                      Separate multiple image URLs using commas.
                    </p>
                  </div>

                  {form.image && (
                    <div>
                      <p className="text-sm text-slate-400 mb-2">
                        Image Preview
                      </p>

                      <img
                        src={form.image}
                        alt="Product Preview"
                        className="w-28 h-28 rounded-xl object-cover border border-slate-700"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                </div>
              </section>

              {/* Product Options */}
              <section className="bg-[#050816] border border-slate-800 rounded-xl p-5">
                <h3 className="text-cyan-400 font-semibold mb-4">
                  Product Options
                </h3>

                <div className="flex flex-col sm:flex-row gap-5">

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={form.featured}
                      onChange={handleChange}
                      className="w-4 h-4 accent-cyan-400"
                    />

                    <span className="text-sm text-slate-300">
                      Featured Product
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isNewArrival"
                      checked={form.isNewArrival}
                      onChange={handleChange}
                      className="w-4 h-4 accent-cyan-400"
                    />

                    <span className="text-sm text-slate-300">
                      New Arrival
                    </span>
                  </label>

                </div>
              </section>

              {/* Form Error */}
              {formError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-center gap-3">
                  <AlertCircle size={20} />
                  <p className="text-sm">{formError}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3 border-t border-slate-800">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={19} />
                      {editingProduct ? "Update Product" : "Save Product"}
                    </>
                  )}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Products;
