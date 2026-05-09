import React, { useState } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { message } from "antd"; // Professional feedback ke liye
import apiClient from "../client/API"; //

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Basic Validation
    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      // 2. API Call (Replace with your actual endpoint)
      const response = await apiClient.post("/auth/reset-password", {
        email: formData.email,
        newPassword: formData.newPassword,
      });

      if (response.data.success) {
        message.success(
          "Password Updated Successfully! Please login with new credentials.",
        );
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-cyan-100/50 border border-gray-100 overflow-hidden relative z-10">
        {/* Industrial Header Section */}
        <div className="bg-cyan-600 p-10 text-white text-center relative">
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-4 rounded-2xl shadow-xl border border-gray-50">
            <Lock size={32} className="text-cyan-600" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter italic">
            Security Reset
          </h2>
          <p className="text-cyan-100 text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-80">
            Star ERP Credentials Update
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-14 space-y-5">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">
              Registered Email
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-cyan-600">
                <Mail size={18} />
              </div>
              <input
                type="email"
                name="email"
                required
                placeholder="vijay@starerp.com"
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white text-sm font-medium transition-all"
              />
            </div>
          </div>

          {/* New Password Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">
              New Secure Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-cyan-600">
                <Lock size={18} />
              </div>
              <input
                type={showPass ? "text" : "password"}
                name="newPassword"
                required
                placeholder="••••••••"
                onChange={handleChange}
                className="w-full pl-11 pr-12 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white text-sm font-medium transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-cyan-600"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">
              Confirm New Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-cyan-600">
                <CheckCircle2 size={18} />
              </div>
              <input
                type={showPass ? "text" : "password"}
                name="confirmPassword"
                required
                placeholder="••••••••"
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-4 bg-gray-50/50 border ${error ? "border-red-300" : "border-gray-100"} rounded-2xl outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white text-sm font-medium transition-all`}
              />
            </div>
          </div>

          {/* Error Message Section */}
          {error && (
            <div className="bg-red-50 text-red-600 text-[10px] font-black p-3 rounded-xl text-center border border-red-100 uppercase italic tracking-wider">
              Error: {error}
            </div>
          )}

          {/* Update Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white py-4 rounded-2xl font-black text-xs tracking-[0.2em] shadow-xl shadow-cyan-100 transition-all active:scale-95 disabled:opacity-50 uppercase italic"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              "UPDATE SYSTEM ACCESS"
            )}
          </button>

          {/* Back to Login Link */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-cyan-600 text-[10px] font-black uppercase tracking-[0.15em] py-2 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Login
          </button>
        </form>

        <div className="p-6 bg-gray-50/30 text-center border-t border-gray-100">
          <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest italic opacity-60">
            Identity Verification Required for Security
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
