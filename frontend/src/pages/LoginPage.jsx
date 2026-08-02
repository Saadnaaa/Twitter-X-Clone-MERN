import React, { useState } from "react";
import BirdLogo from "../svgs/BirdLogo";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { loginUser } from "../api/authApi.js";
import toast from "react-hot-toast";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuthUser, loading, setLoading, checkAuth } = useAuth();
  const [formData, setFormData] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await loginUser(formData);
      setAuthUser(data);
      await checkAuth();
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Container Card */}
      <div className="w-full max-w-5xl bg-slate-900/60 border border-slate-800 rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[600px] transition-all duration-300">
        {/* Left Side: Visual Branding & Logo */}
        <div className="relative flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border-b lg:border-b-0 lg:border-r border-slate-800/80 overflow-hidden">
          {/* Subtle Ambient Background Glow */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Logo Container with Smooth Hover Scale */}
          <div className="relative z-10 flex flex-col items-center text-center space-y-4 group">
            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 group-hover:scale-105 group-hover:border-sky-500/50 group-hover:shadow-lg group-hover:shadow-sky-500/10 transition-all duration-300 ease-out">
              <BirdLogo className="w-20 h-20 sm:w-28 sm:h-28 text-sky-400 group-hover:rotate-3 transition-transform duration-300" />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-white">
                Happening now
              </h2>
              <p className="text-sm text-slate-400 max-w-xs">
                Join the conversation and see what's trending across the globe.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form Content */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Login to Twitter/X
            </h1>
            <p className="text-sm text-slate-400">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Input Group */}
            <div className="space-y-1.5">
              <label
                htmlFor="username"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                name="username"
                onChange={handleChange}
                placeholder="Enter your username"
                value={formData.username}
                required
                className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 hover:border-slate-700 transition-all duration-200"
              />
            </div>

            {/* Password Input Group */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="Enter your password"
                value={formData.password}
                required
                className="w-full px-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 hover:border-slate-700 transition-all duration-200"
              />
            </div>

            {/* Submit Button with Hover & Tap Animations */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white font-semibold text-sm rounded-xl shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Footer Link */}
          <div className="pt-2 text-center text-sm text-slate-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-sky-400 hover:text-sky-300 hover:underline transition-colors duration-150 ml-1"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
