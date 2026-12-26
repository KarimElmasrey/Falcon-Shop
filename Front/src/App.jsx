import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import Favorites from "./Pages/Favorites";
import Shop from "./Pages/Shop";
import Contact from "./Pages/Contact";
import Checkout from "./Pages/Checkout";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import AdminDashboard from "./Pages/AdminDashboard";
import Orders from "./Pages/Admin/Orders";
import Products from "./Pages/Admin/Products";

// Components
import Layout from "./Components/Layout/Layout";
import IntroSplash from "./Components/UI/IntroSplash";

// Routes
import ProtectedRoute from "./Routes/ProtectedRoute";

// Context
import ShopContextProvider from "./Context/ShopContext";
import { AuthProvider } from "./Context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <ShopContextProvider>
        <IntroSplash />

        <Routes>
          {/* Main Website */}
          <Route element={<Layout />}>

            {/* Admin Protected Pages */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<Products />} />
              <Route path="/admin/orders" element={<Orders />} />
            </Route>

            {/* Public Pages */}
            <Route path="/" element={<Home />} />

            <Route path="/shop" element={<Shop />} />

            <Route
              path="/product/:productId"
              element={<Product />}
            />

            <Route path="/cart" element={<Cart />} />

            <Route path="/favorites" element={<Favorites />} />

            <Route path="/contact" element={<Contact />} />

            {/* Protected Pages */}
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<Checkout />} />
            </Route>

          </Route>

          {/* Authentication Pages */}
          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

        </Routes>

      </ShopContextProvider>
    </AuthProvider>
  );
}