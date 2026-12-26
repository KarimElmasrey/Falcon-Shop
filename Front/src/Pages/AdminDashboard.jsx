import { useEffect, useState } from "react";
import API_URL from "../config/api";

import {
  Package,
  ShoppingCart,
  Users,
  Wallet,
  RefreshCw,
  Menu,
} from "lucide-react";

import AdminSidebar from "../Components/Admin/AdminSidebar";

const AdminDashboard = () => {
  // Dashboard Statistics
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  // Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Recent Orders
  const [recentOrders, setRecentOrders] = useState([]);

  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/admin/dashboard`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load dashboard"
        );
      }

      setStats(data.stats);
      setRecentOrders(data.recentOrders);

    } catch (error) {
      console.error("Dashboard Error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Load Data When Component Mounts
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Statistics Cards
  const cards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "text-pink-400",
      bg: "bg-pink-400/10",
    },
    {
      title: "Delivered Revenue",
      value: `${stats.totalRevenue.toLocaleString()} EGP`,
      icon: Wallet,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
  ];

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-cyan-400 font-medium animate-pulse">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      {/* Admin Sidebar */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen p-5 md:p-8">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden mb-6 flex items-center gap-2 bg-[#0B1220] border border-slate-700 px-4 py-3 rounded-xl text-cyan-400 hover:bg-slate-800 transition"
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
              Admin Dashboard
            </h1>

            <p className="text-slate-400 mt-2">
              Welcome back! Here's what's happening in your store.
            </p>
          </div>

          <button
            onClick={fetchDashboardData}
            className="flex items-center justify-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 px-4 py-3 rounded-xl hover:bg-cyan-500/20 transition"
          >
            <RefreshCw size={18} />
            Refresh Data
          </button>

        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-6 flex flex-wrap items-center justify-between gap-3">

            <p>{error}</p>

            <button
              onClick={fetchDashboardData}
              className="underline hover:text-red-300"
            >
              Try again
            </button>

          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-[#0B1220] border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="flex items-center justify-between mb-5">

                  <p className="text-slate-400 text-sm">
                    {card.title}
                  </p>

                  <div
                    className={`${card.bg} ${card.color} p-3 rounded-xl`}
                  >
                    <Icon size={22} />
                  </div>

                </div>

                <h2 className="text-2xl md:text-3xl font-bold">
                  {card.value}
                </h2>

              </div>
            );
          })}

        </div>

        {/* Recent Orders */}
        <div className="bg-[#0B1220] border border-slate-800 rounded-2xl overflow-hidden">

          {/* Section Header */}
          <div className="p-6 border-b border-slate-800">

            <h2 className="text-xl font-bold">
              Recent Orders
            </h2>

            <p className="text-slate-400 text-sm mt-1">
              Latest orders received by your store
            </p>

          </div>

          {/* Empty Orders */}
          {recentOrders.length === 0 ? (

            <div className="text-center py-12">

              <ShoppingCart
                size={40}
                className="text-slate-600 mx-auto mb-3"
              />

              <p className="text-slate-400">
                No orders found.
              </p>

            </div>

          ) : (

            /* Orders Table */
            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[700px]">

                <thead className="bg-slate-900/60 text-slate-400 text-sm">

                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Products</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>

                </thead>

                <tbody>

                  {recentOrders.map((order) => (

                    <tr
                      key={order._id}
                      className="border-t border-slate-800 hover:bg-slate-900/40 transition"
                    >

                      {/* Customer */}
                      <td className="p-4 font-medium">
                        {order.shippingAddress?.fullName || "Guest"}
                      </td>

                      {/* Products */}
                      <td className="p-4 text-slate-300">
                        {order.items.length} items
                      </td>

                      {/* Total */}
                      <td className="p-4 font-semibold text-cyan-400">
                        {order.totalAmount.toLocaleString()} EGP
                      </td>

                      {/* Payment Status */}
                      <td className="p-4">

                        <span className="text-yellow-400 text-sm capitalize">
                          {order.paymentStatus}
                        </span>

                      </td>

                      {/* Order Status */}
                      <td className="p-4">

                        <span
                          className={`text-sm px-3 py-1 rounded-full capitalize ${
                            order.orderStatus === "delivered"
                              ? "bg-emerald-400/10 text-emerald-400"
                              : order.orderStatus === "cancelled"
                              ? "bg-red-400/10 text-red-400"
                              : "bg-yellow-400/10 text-yellow-400"
                          }`}
                        >
                          {order.orderStatus}
                        </span>

                      </td>

                      {/* Date */}
                      <td className="p-4 text-slate-400 text-sm">
                        {new Date(order.createdAt).toLocaleDateString("en-GB")}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;