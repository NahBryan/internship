import React, { useState,  } from "react";
import { FaEnvelope } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Password Reset Sent",
      description: `Check your inbox for reset instructions sent to ${email}`,
      variant: "success",
    });
    navigate("/otp-verify");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-200 p-8">
        <h2 className="text-center text-2xl font-semibold text-green-800 mb-6">
          Forgot Password
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-green-700">
              Email Address
            </label>
            <div className="relative mt-1">
              <FaEnvelope className="absolute left-3 top-3 text-green-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Send Reset Link
          </button>
        </form>
      </main>
    </div>
  );
}
