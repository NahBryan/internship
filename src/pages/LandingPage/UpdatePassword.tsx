// src/pages/UpdatePassword.tsx
import React, { useState } from "react";
import { FaLock, FaEye, FaEyeSlash, FaKey } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import apiClient from "@/components/utils/apiclient";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); // e.g. /update-password?token=123

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      toast({
        title: "Passwords do not match",
        description: "Please re-enter your password correctly.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsLoading(true);
      await apiClient.post("/auth/update-password", { token, password });
      toast({
        title: "Password Updated",
        description: "Your password has been successfully reset.",
        variant: "success",
      });
      navigate("/signin");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update password. Try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      {/* Header */}
      <header className="text-center mb-8 flex flex-col items-center">
        <FaKey className="text-green-600 text-4xl mb-2" />
        <h1 className="text-3xl font-extrabold text-green-900 tracking-tight">
          Update Password
        </h1>
        <p className="text-green-600 font-medium">
          Set your new secure password
        </p>
      </header>

      {/* Update Password Card */}
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-200 p-8">
        <h2 className="text-center text-xl font-semibold text-green-800 mb-6">
          Reset Your Password
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              New Password
            </label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-3 text-green-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full pl-10 pr-10 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-green-400 hover:text-green-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              Confirm Password
            </label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-3 text-green-400" />
              <input
                type={showConfirm ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Confirm new password"
                className="w-full pl-10 pr-10 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3 text-green-400 hover:text-green-600"
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            {isLoading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </main>
    </div>
  );
}
