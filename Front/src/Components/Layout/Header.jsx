
import { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  UserRound,
  Menu,
  X,
  Search,
  LogOut,
  LayoutDashboard,
  Package,
  ChevronDown,
} from "lucide-react";

import { ShopContext } from "../../Context/ShopContext";
import { useAuth } from "../../Context/AuthContext";
import MenuItems from "./MenuItems";
import logo from "../../assets/Logo2.png";

export default function Header() {
  const { cartItems, cartAnimation } = useContext(ShopContext);
  const { user, loading, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isCartActive = location.pathname === "/cart";

  const cartItemCount = Object.values(cartItems || {}).reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  // Search
  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);

      setMenuOpen(false);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await logout();

      setUserMenuOpen(false);
      setMenuOpen(false);

      navigate("/login");
    } catch (error) {
      console.error("Logout Error:", error);
      alert(error.message || "Unable to logout. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // User Account Menu
  const UserAccountMenu = ({ isMobile = false }) => (
    <div className={`relative ${isMobile ? "w-full" : ""}`}>

      <button
        type="button"
        onClick={() => setUserMenuOpen(!userMenuOpen)}
        className={`
          flex items-center gap-2
          text-slate-300 hover:text-cyan-400
          transition-all
          ${isMobile ? "w-full" : ""}
        `}
      >
        <UserRound className="w-5 h-5" />

        <span className="max-w-[130px] truncate">
          {user?.name || "Account"}
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform ${
            userMenuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {userMenuOpen && (
        <div
          className={`
            ${isMobile
              ? "relative mt-3 w-full"
              : "absolute right-0 top-full mt-4 w-56"
            }
            bg-[#0B1220]
            border border-slate-700
            rounded-xl
            shadow-xl
            overflow-hidden
            z-[60]
          `}
        >
          {/* User Info */}
          <div className="px-4 py-3 border-b border-slate-700">
            <p className="text-white font-semibold truncate">
              {user?.name}
            </p>

            <p className="text-xs text-slate-400 truncate mt-1">
              {user?.email}
            </p>

            <span
              className={`
                inline-block mt-2 px-2 py-1
                rounded-full text-xs font-semibold
                ${
                  user?.role === "admin"
                    ? "bg-purple-500/10 text-purple-400"
                    : "bg-cyan-500/10 text-cyan-400"
                }
              `}
            >
              {user?.role === "admin" ? "Administrator" : "Customer"}
            </span>
          </div>

          {/* Admin Dashboard */}
          {user?.role === "admin" && (
            <Link
              to="/admin"
              onClick={() => setUserMenuOpen(false)}
              className="
                flex items-center gap-3
                px-4 py-3
                text-sm text-slate-300
                hover:bg-cyan-500/10 hover:text-cyan-400
                transition-colors
              "
            >
              <LayoutDashboard size={18} />
              Admin Dashboard
            </Link>
          )}

          {/* My Orders */}
          <Link
            to="/my-orders"
            onClick={() => setUserMenuOpen(false)}
            className="
              flex items-center gap-3
              px-4 py-3
              text-sm text-slate-300
              hover:bg-cyan-500/10 hover:text-cyan-400
              transition-colors
            "
          >
            <Package size={18} />
            My Orders
          </Link>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              text-sm text-red-400
              hover:bg-red-500/10
              transition-colors
              disabled:opacity-50
            "
          >
            <LogOut size={18} />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className="relative">
      <nav
        className="
          fixed top-0 left-0
          w-full h-20 z-50
          bg-[#050816]
          border-b border-cyan-500/10
        "
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-full">

          {/* Desktop */}
          <div className="hidden md:flex h-full items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="Falcon Shop"
                className="h-14 object-contain"
              />

              <span
                className="
                  text-2xl font-extrabold mt-4
                  bg-gradient-to-r
                  from-cyan-400 via-sky-400 to-pink-500
                  bg-clip-text text-transparent
                "
              >
                Falcon Shop
              </span>
            </Link>

            {/* Center Menu */}
            <div className="flex items-center gap-5">
              <MenuItems isMobile={false} />

              {/* Search */}
              <div className="relative flex items-center">
                {isSearchOpen && (
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="
                      bg-transparent
                      border border-slate-700 rounded-full
                      focus:outline-none
                      text-slate-300 placeholder:text-slate-500
                      px-4 py-1 pr-10
                      w-48 transition-all duration-300
                    "
                    placeholder="Search..."
                  />
                )}

                <Search
                  className={`
                    ${isSearchOpen ? "absolute right-3" : "relative"}
                    w-5 h-5 text-slate-400
                    cursor-pointer transition-all duration-300
                    hover:scale-110
                  `}
                  onClick={() => {
                    if (isSearchOpen && searchQuery.trim() !== "") {
                      handleSearch();
                    } else {
                      setIsSearchOpen(!isSearchOpen);
                    }
                  }}
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-6">

              {!loading && (
                user ? (
                  <UserAccountMenu />
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="
                        flex items-center gap-2
                        text-slate-300 hover:text-cyan-400
                        transition-all
                      "
                    >
                      <UserRound className="w-5 h-5" />
                      Login
                    </Link>

                    <Link
                      to="/signup"
                      className="
                        px-5 py-2 rounded-full
                        text-sm font-semibold text-white
                        bg-gradient-to-r
                        from-cyan-500 via-purple-500 to-pink-600
                        hover:brightness-110
                        hover:shadow-[0_0_15px_rgba(34,211,238,0.25)]
                        transition-all duration-300 active:scale-95
                      "
                    >
                      Sign Up
                    </Link>
                  </>
                )
              )}

              {/* Cart */}
              <Link
                to="/cart"
                className={`
                  flex items-center gap-2
                  transition-all hover:text-pink-500
                  ${isCartActive ? "text-pink-500" : "text-slate-300"}
                `}
              >
                <div className="relative flex items-center">
                  <ShoppingCart
                    className={`
                      w-5 h-5 transition-transform duration-300
                      ${cartAnimation ? "animate-bounce" : "scale-100"}
                    `}
                  />

                  {cartItemCount > 0 && (
                    <span
                      className="
                        absolute -top-2 -right-2
                        w-4 h-4 rounded-full
                        flex items-center justify-center
                        text-[10px] text-white
                        bg-gradient-to-r from-cyan-500 to-pink-500
                      "
                    >
                      {cartItemCount}
                    </span>
                  )}
                </div>

                Cart
              </Link>
            </div>
          </div>

          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between h-full">

            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="Falcon Shop"
                className="h-12"
              />

              <span
                className="
                  font-bold
                  bg-gradient-to-r from-cyan-400 to-pink-500
                  bg-clip-text text-transparent
                "
              >
                Falcon Shop
              </span>
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div
              className="
                absolute top-20 left-0
                w-full
                bg-[#0B1220]
                border-t border-slate-800
                shadow-2xl
              "
            >
              <div className="p-6 flex flex-col gap-5">

                {/* Mobile Search */}
                <div className="relative flex items-center w-full mb-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="
                      bg-transparent
                      border border-slate-700 rounded-full
                      focus:outline-none focus:border-cyan-500
                      text-slate-300 placeholder:text-slate-500
                      px-4 py-2 pr-10
                      w-full transition-all duration-300
                    "
                    placeholder="Search..."
                  />

                  <Search
                    onClick={handleSearch}
                    className="
                      absolute right-4
                      w-5 h-5 text-slate-400 cursor-pointer
                    "
                  />
                </div>

                <MenuItems
                  isMobile={true}
                  setsideBarOpen={setMenuOpen}
                />

                {/* Mobile User Actions */}
                {!loading && (
                  user ? (
                    <UserAccountMenu isMobile />
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setMenuOpen(false)}
                        className="
                          text-slate-300 hover:text-cyan-400
                          flex items-center gap-2
                        "
                      >
                        <UserRound className="w-5 h-5" />
                        Login
                      </Link>

                      <Link
                        to="/signup"
                        onClick={() => setMenuOpen(false)}
                        className="
                          w-fit px-5 py-2 rounded-full
                          text-sm font-semibold text-white
                          bg-gradient-to-r
                          from-cyan-500 via-purple-500 to-pink-600
                          hover:brightness-110 transition-all duration-300
                        "
                      >
                        Sign Up
                      </Link>
                    </>
                  )
                )}

                {/* Mobile Cart */}
                <Link
                  to="/cart"
                  onClick={() => setMenuOpen(false)}
                  className={`
                    hover:text-pink-500
                    flex items-center gap-2
                    ${isCartActive ? "text-pink-500" : "text-slate-300"}
                  `}
                >
                  <div className="relative">
                    <ShoppingCart className="w-5 h-5" />

                    {cartItemCount > 0 && (
                      <span
                        className="
                          absolute -top-2 -right-2
                          w-5 h-5 rounded-full
                          flex items-center justify-center
                          text-[10px] text-white
                          bg-gradient-to-r from-cyan-500 to-pink-500
                        "
                      >
                        {cartItemCount}
                      </span>
                    )}
                  </div>

                  Cart
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="h-20" />
    </header>
  );
}
