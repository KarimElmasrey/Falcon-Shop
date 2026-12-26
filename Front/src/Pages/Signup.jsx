import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config/api";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import logo from "../assets/Logo2.png";
import modelsImage from "../assets/login-models.jpeg";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };
  
// Handle Signup
const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");
  setMessageType("");

  if (formData.password !== formData.confirmPassword) {
    setMessage("Passwords do not match!");
    setMessageType("error");
    return;
  }

  if (!formData.agreeTerms) {
    setMessage("Please agree to the Terms & Conditions.");
    setMessageType("error");
    return;
  }

  try {
    setIsSubmitting(true);

    const registeredEmail = formData.email.trim();

    const response = await fetch(
      `${API_URL}/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name.trim(),
          email: registeredEmail,
          password: formData.password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Registration failed.");
    }

    setMessage("Account created successfully! Please login.");
    setMessageType("success");

    // Clear Form
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    });

    // Redirect to Login after successful registration
    setTimeout(() => {
      navigate("/login", {
        state: {
          registered: true,
          email: registeredEmail,
        },
      });
    }, 1200);

  } catch (error) {
    setMessage(
      error.message === "Failed to fetch"
        ? "Unable to connect to the server. Please try again."
        : error.message
    );

    setMessageType("error");

  } finally {
    setIsSubmitting(false);
  }
};


  const inputStyle = `
    w-full bg-[#050b11]
    border border-white/10
    rounded-lg
    py-3 pl-11 pr-4
    text-sm text-white
    placeholder:text-gray-500
    outline-none
    transition-all duration-300
    focus:border-cyan-400
    focus:ring-1 focus:ring-cyan-400/30
  `;

  return (
    <main className="min-h-screen bg-[#050816] text-white flex items-center justify-center p-3 sm:p-6">

      <div className="
        w-full max-w-[1050px]
        min-h-[650px]
        bg-[#080f17]
        border border-white/10
        rounded-2xl
        shadow-[0_0_30px_rgba(0,0,0,0.4)]
        overflow-hidden
        grid grid-cols-1 md:grid-cols-2
      ">

        {/* Models Image */}
        <div className="hidden md:block relative overflow-hidden">
          <img
            src={modelsImage}
            alt="Falcon Shop Fashion Models"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/40 to-transparent" />
        </div>

        {/* Signup Section */}
        <div className="flex flex-col items-center justify-center px-5 py-8 sm:px-10 md:px-8 lg:px-12">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-7">
            <img
              src={logo}
              alt="Falcon Logo"
              className="h-22 object-contain"
            />

            <span className="
              text-4xl
              mt-4
              font-extrabold
              bg-gradient-to-r
              from-cyan-400
              via-sky-400
              to-pink-500
              bg-clip-text
              text-transparent
            ">
              Falcon Shop
            </span>
          </Link>

          {/* Form Card */}
          <div className="
            w-full max-w-[430px]
            bg-[#0b121a]/80
            border border-white/10
            rounded-xl
            p-5 sm:p-7
            shadow-lg
          ">

            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2">
                Create Account <span>✨</span>
              </h1>

              <p className="text-gray-400 text-sm">
                Join us today
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputStyle}
                    minLength={2}
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputStyle}
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`${inputStyle} pr-11`}
                    minLength={8}
                    required
                    disabled={isSubmitting}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className={`${inputStyle} pr-11`}
                    required
                    disabled={isSubmitting}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="accent-pink-500 w-4 h-4"
                  disabled={isSubmitting}
                />

                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-cyan-400 hover:text-pink-400 transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </span>
              </label>

              {/* Feedback Message */}
              {message && (
                <div
                  className={`
                    flex items-center gap-2
                    p-3 rounded-lg text-sm
                    ${
                      messageType === "success"
                        ? "bg-green-500/10 border border-green-500/30 text-green-400"
                        : "bg-red-500/10 border border-red-500/30 text-red-400"
                    }
                  `}
                >
                  {messageType === "success" ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}

                  <span>{message}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full py-3 rounded-lg
                  font-semibold text-sm
                  bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-600
                  hover:brightness-110
                  hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
                  transition-all duration-300
                  active:scale-[0.98]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                "
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <LoaderCircle size={18} className="animate-spin" />
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>

            </form>

            {/* Login Link */}
            <div className="text-center mt-7 text-sm text-gray-400">
              Already have an account?{" "}

              <Link
                to="/login"
                className="text-cyan-400 hover:text-pink-400 font-medium transition-colors"
              >
                Login
              </Link>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
