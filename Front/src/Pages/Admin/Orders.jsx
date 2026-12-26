import { useEffect, useState } from "react";
import API_URL from "../../config/api";
import {
  ShoppingCart,
  Search,
  RefreshCw,
  Menu,
  Eye,
  X,
  Package,
  MapPin,
  Phone,
  User,
  CalendarDays,
  Wallet,
  Truck,
} from "lucide-react";

import AdminSidebar from "../../Components/Admin/AdminSidebar";

const orderStatuses = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const statusStyles = {
  pending: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
  confirmed: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  processing: "bg-purple-400/10 text-purple-400 border-purple-400/20",
  shipped: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
  delivered: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  cancelled: "bg-red-400/10 text-red-400 border-red-400/20",
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatPrice = (price) => {
  return `${Number(price || 0).toLocaleString()} EGP`;
};

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch All Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/orders`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load orders");
      }

      setOrders(data.orders || []);

    } catch (error) {
      console.error("Orders Error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update Order Status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            orderStatus: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update order");
      }

      // Update Orders State
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId
            ? data.order
            : order
        )
      );

      // Update Selected Order If Open
      setSelectedOrder((prevOrder) =>
        prevOrder?._id === orderId
          ? data.order
          : prevOrder
      );

      setSuccess("Order status updated successfully!");

    } catch (error) {
      console.error("Update Order Error:", error);
      setError(error.message);

    } finally {
      setUpdatingId(null);
    }
  };

  // Search and Filter
  const filteredOrders = orders.filter((order) => {
    const customerName =
      order.shippingAddress?.fullName || "";

    const phone =
      order.shippingAddress?.phone || "";

    const orderId = order._id || "";

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      customerName.toLowerCase().includes(search) ||
      phone.includes(searchTerm) ||
      orderId.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "all" ||
      order.orderStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-cyan-400 font-medium animate-pulse">
            Loading Orders...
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

        {/* Mobile Menu */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden mb-6 flex items-center gap-2 bg-[#0B1220] border border-slate-700 px-4 py-3 rounded-xl text-cyan-400"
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
              Orders Management
            </h1>

            <p className="text-slate-400 mt-2">
              View, manage and track customer orders.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 px-4 py-3 rounded-xl hover:bg-cyan-500/20 transition"
          >
            <RefreshCw size={18} />
            Refresh Orders
          </button>

        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl mb-5">
            {success}
          </div>
        )}

        {/* Orders Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">

          {orderStatuses.map((status) => {
            const count = orders.filter(
              (order) => order.orderStatus === status
            ).length;

            return (
              <div
                key={status}
                className="bg-[#0B1220] border border-slate-800 rounded-xl p-4"
              >
                <p className="text-slate-400 text-xs capitalize mb-2">
                  {status}
                </p>

                <h3 className="text-2xl font-bold">
                  {count}
                </h3>
              </div>
            );
          })}

        </div>

        {/* Search & Filter */}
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by customer, phone or order ID..."
                className="w-full bg-[#050816] border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-400 transition"
              />

            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#050816] border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
            >
              <option value="all">All Orders</option>

              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}

            </select>

          </div>

          <p className="text-slate-500 text-sm mt-4">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>

        </div>

        {/* Orders Table */}
        <div className="bg-[#0B1220] border border-slate-800 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-slate-800">

            <h2 className="text-xl font-bold">
              All Orders
            </h2>

            <p className="text-slate-400 text-sm mt-1">
              Manage customer orders and update their status.
            </p>

          </div>

          {filteredOrders.length === 0 ? (

            <div className="text-center py-16">

              <ShoppingCart
                size={45}
                className="text-slate-600 mx-auto mb-4"
              />

              <p className="text-slate-400">
                No orders found.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[950px]">

                <thead className="bg-slate-900/60 text-slate-400 text-sm">

                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Products</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Order Status</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Details</th>
                  </tr>

                </thead>

                <tbody>

                  {filteredOrders.map((order) => (

                    <tr
                      key={order._id}
                      className="border-t border-slate-800 hover:bg-slate-900/40 transition"
                    >

                      {/* Order ID */}
                      <td className="p-4 text-slate-400 text-xs">
                        #{order._id.slice(-8)}
                      </td>

                      {/* Customer */}
                      <td className="p-4">
                        <p className="font-medium">
                          {order.shippingAddress?.fullName || "Guest"}
                        </p>

                        <p className="text-slate-500 text-xs mt-1">
                          {order.shippingAddress?.phone}
                        </p>
                      </td>

                      {/* Products */}
                      <td className="p-4 text-slate-300">
                        {order.items?.reduce(
                          (total, item) => total + item.quantity,
                          0
                        ) || 0} items
                      </td>

                      {/* Total */}
                      <td className="p-4 font-semibold text-cyan-400">
                        {formatPrice(order.totalAmount)}
                      </td>

                      {/* Payment */}
                      <td className="p-4">
                        <span className="text-yellow-400 text-sm capitalize">
                          {order.paymentStatus}
                        </span>
                      </td>

                      {/* Order Status */}
                      <td className="p-4">

                        <select
                          value={order.orderStatus}
                          disabled={updatingId === order._id}
                          onChange={(e) =>
                            handleStatusChange(
                              order._id,
                              e.target.value
                            )
                          }
                          className={`border rounded-lg px-3 py-2 text-xs capitalize outline-none cursor-pointer disabled:opacity-50 ${
                            statusStyles[order.orderStatus] ||
                            "bg-slate-800 text-white border-slate-700"
                          }`}
                        >

                          {orderStatuses.map((status) => (
                            <option
                              key={status}
                              value={status}
                              className="bg-[#0B1220] text-white"
                            >
                              {status}
                            </option>
                          ))}

                        </select>

                      </td>

                      {/* Date */}
                      <td className="p-4 text-slate-400 text-sm">
                        {formatDate(order.createdAt)}
                      </td>

                      {/* Details */}
                      <td className="p-4">

                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
                        >
                          <Eye size={17} />
                          View
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

      {/* Order Details Modal */}
      {selectedOrder && (

        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="bg-[#0B1220] border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-800">

              <div>
                <h2 className="text-xl font-bold">
                  Order Details
                </h2>

                <p className="text-slate-400 text-sm mt-1">
                  #{selectedOrder._id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition"
              >
                <X size={22} />
              </button>

            </div>

            <div className="p-6 space-y-6">

              {/* Customer Information */}
              <div>

                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <User size={18} className="text-cyan-400" />
                  Customer Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="bg-[#050816] p-4 rounded-xl">
                    <p className="text-slate-500 text-xs mb-2">
                      Full Name
                    </p>

                    <p>
                      {selectedOrder.shippingAddress?.fullName || "N/A"}
                    </p>
                  </div>

                  <div className="bg-[#050816] p-4 rounded-xl">
                    <p className="text-slate-500 text-xs mb-2">
                      Phone
                    </p>

                    <p className="flex items-center gap-2">
                      <Phone size={15} className="text-cyan-400" />
                      {selectedOrder.shippingAddress?.phone || "N/A"}
                    </p>
                  </div>

                </div>

              </div>

              {/* Shipping Address */}
              <div>

                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <MapPin size={18} className="text-cyan-400" />
                  Shipping Address
                </h3>

                <div className="bg-[#050816] p-4 rounded-xl space-y-2 text-sm">

                  <p>
                    {selectedOrder.shippingAddress?.governorate}
                    {" - "}
                    {selectedOrder.shippingAddress?.city}
                  </p>

                  <p className="text-slate-300">
                    {selectedOrder.shippingAddress?.address}
                  </p>

                  {selectedOrder.shippingAddress?.notes && (
                    <p className="text-slate-500">
                      Notes: {selectedOrder.shippingAddress.notes}
                    </p>
                  )}

                </div>

              </div>

              {/* Products */}
              <div>

                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <Package size={18} className="text-cyan-400" />
                  Ordered Products
                </h3>

                <div className="space-y-3">

                  {selectedOrder.items?.map((item, index) => (

                    <div
                      key={`${item.productId}-${index}`}
                      className="flex items-center gap-4 bg-[#050816] p-3 rounded-xl"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover bg-slate-800"
                      />

                      <div className="flex-1 min-w-0">

                        <p className="font-medium text-sm">
                          {item.name}
                        </p>

                        <p className="text-slate-500 text-xs mt-1">
                          Quantity: {item.quantity}
                        </p>

                      </div>

                      <p className="text-cyan-400 font-semibold text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

              {/* Order Summary */}
              <div className="bg-[#050816] rounded-xl p-5 space-y-3">

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span>
                    {formatPrice(selectedOrder.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Shipping Cost</span>
                  <span>
                    {formatPrice(selectedOrder.shippingCost)}
                  </span>
                </div>

                <div className="border-t border-slate-800 pt-3 flex justify-between font-bold">
                  <span>Total Amount</span>
                  <span className="text-cyan-400">
                    {formatPrice(selectedOrder.totalAmount)}
                  </span>
                </div>

              </div>

              {/* Order Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-[#050816] p-4 rounded-xl">
                  <p className="text-slate-500 text-xs mb-2 flex items-center gap-2">
                    <CalendarDays size={15} />
                    Order Date
                  </p>

                  <p>{formatDate(selectedOrder.createdAt)}</p>
                </div>

                <div className="bg-[#050816] p-4 rounded-xl">
                  <p className="text-slate-500 text-xs mb-2 flex items-center gap-2">
                    <Wallet size={15} />
                    Payment Method
                  </p>

                  <p className="capitalize">
                    {selectedOrder.paymentMethod?.replaceAll("_", " ")}
                  </p>
                </div>

              </div>

              {/* Status Update */}
              <div>

                <h3 className="font-semibold flex items-center gap-2 mb-3">
                  <Truck size={18} className="text-cyan-400" />
                  Update Order Status
                </h3>

                <select
                  value={selectedOrder.orderStatus}
                  disabled={updatingId === selectedOrder._id}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedOrder._id,
                      e.target.value
                    )
                  }
                  className="w-full bg-[#050816] border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400 disabled:opacity-50"
                >

                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-800 flex justify-end">

              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Orders;