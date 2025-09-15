import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

export default function OtpVerify() {
  const [otp, setOtp] = useState("");
  const { toast } = useToast();
    const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "OTP Verified",
      description: "Your account has been verified successfully 🎉",
      variant: "success",
    });
    navigate('/update-password');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-200 p-8">
        <h2 className="text-center text-2xl font-semibold text-green-800 mb-6">
          Verify OTP
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-green-700">
              Enter OTP
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="6-digit code"
              maxLength={6}
              className="w-full text-center tracking-widest py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-xl font-bold"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Verify OTP
          </button>
        </form>
      </main>
    </div>
  );
}
