import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API_URL from "../config/api";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { useAuth } from "../Context/AuthContext";

import logo from "../assets/Logo2.png";
import modelsImage from "../assets/login-models.jpeg";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();

  // بيانات التسجيل السابقة
  const registered = location.state?.registered;
  const registeredEmail = location.state?.email || "";

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [message, setMessage] = useState({
    type: registered ? "success" : "",
    text: registered
      ? "Account created successfully! Please login."
      : "",
  });

  const [formData, setFormData] = useState({
    email: registeredEmail,
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage({ type: "", text: "" });

    if (!formData.email.trim() || !formData.password) {
      setMessage({
        type: "error",
        text: "Please enter your email and password.",
      });
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: formData.email.trim(),
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage({
          type: "error",
          text: data.message || "Invalid email or password.",
        });
        return;
      }

      // Update AuthContext with logged-in user
      setUser(data.user);

      setMessage({
        type: "success",
        text: "Login successful! Welcome back.",
      });

      setFormData({
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1200);

    } catch (error) {
      setMessage({
        type: "error",
        text: "Unable to connect to the server. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-6xl min-h-[650px] grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1220] shadow-[0_0_50px_rgba(6,182,212,0.08)]">

        {/* Left Side - Image */}

        <div className="hidden md:block relative overflow-hidden">

          <img
            src={modelsImage}
            alt="Fashion Models"
            className="absolute inset-0 w-full h-full object-center object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/30 to-transparent" />

          <div className="absolute bottom-10 left-8 right-8">

            <h2 className="text-4xl font-extrabold leading-tight">
              Welcome Back to{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Falcon Shop
              </span>
            </h2>

            <p className="text-slate-300 mt-4 text-sm leading-7">
              Your style, your identity. Discover the latest trends
              and enjoy a shopping experience made for you.
            </p>

          </div>

        </div>

        {/* Right Side - Login Form */}

        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">

          {/* Logo */}

          <Link to="/" className="flex items-center justify-center gap-2 mb-10">

            <img
              src={logo}
              alt="Falcon Shop"
              className="h-20 object-contain"
            />

            <span className="text-4xl font-extrabold mt-4 mr-5.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-pink-500 bg-clip-text text-transparent">
              Falcon Shop
            </span>

          </Link>

          {/* Heading */}

          <div className="text-center mb-8">

            <h1 className="text-3xl font-bold mb-3">
              Welcome Back!
            </h1>

            <p className="text-slate-400 text-sm">
              Login to your account and continue shopping.
            </p>

          </div>

          {/* Form */}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}

            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full bg-[#050816] border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-[#050816] border border-slate-700 rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-slate-600 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            {/* Error / Success Message */}

            {message.text && (
              <div
                className={`text-sm text-center rounded-xl p-3 border ${
                  message.type === "success"
                    ? "text-green-400 bg-green-500/10 border-green-500/20"
                    : "text-red-400 bg-red-500/10 border-red-500/20"
                }`}
              >
                {message.text}
              </div>
            )}

            {/* Login Button */}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-600 hover:brightness-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.2)] transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {isLoading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  Login
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>

          {/* Signup Link */}

          <p className="text-center text-sm text-slate-400 mt-8">

            Don't have an account?{" "}

            <Link
              to="/signup"
              className="font-semibold text-cyan-400 hover:text-pink-400 transition-colors"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </section>
  );
}
