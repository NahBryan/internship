// src/pages/Register.tsx
import React, { useState } from "react";
import { FaEnvelope, FaLock, FaPhone, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdLocationCity, MdHome, MdWork } from "react-icons/md";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import apiClient from "@/components/utils/apiclient";
import { useAuth } from "@/contexts/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    address: "",
    city: "",
    role: "citizen",
    phone: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();
  const navigate = useNavigate();
  const {signup} = useAuth();
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validatePhone = (phone: string) => {
    // Cameroon format: +2376XXXXXXXX (9 digits after +2376)
    const cameroonRegex = /^\+2376[0-9]{8}$/;
    return cameroonRegex.test(phone);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(form.phone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Phone number must follow Cameroon format: +2376XXXXXXXX",
        variant: "destructive",
      });
      return;
    }
    const success = await signup(form.email,form.password,form.address,form.city,Number(form.phone));
    if (success) {
        toast({
        title: "Account Created",
        description: "Your account has been successfully created !",
        variant: "success",
      });
      setIsLoading(false);
      navigate("/signin");
    }else{
       toast({
        title: "Registration Failed",
        description: "Please check your details and try again.",
        variant: "destructive",
      }); 
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-green-900 tracking-tight mb-2">
          Create Your <span className="text-green-600">CITYCLEAN</span> Account
        </h1>
        <p className="text-green-600 font-medium">
          Join us in building a sustainable future 🌍
        </p>
      </header>

      {/* Register Card */}
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-200 p-8">
        <h2 className="text-center text-2xl font-semibold text-green-800 mb-6">
          Register
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              Email Address
            </label>
            <div className="relative mt-1">
              <FaEnvelope className="absolute left-3 top-3 text-green-400" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              Password
            </label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-3 text-green-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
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

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              Address
            </label>
            <div className="relative mt-1">
              <MdHome className="absolute left-3 top-3 text-green-400" />
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter your address"
                className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              City
            </label>
            <div className="relative mt-1">
              <MdLocationCity className="absolute left-3 top-3 text-green-400" />
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter your city"
                className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-green-700">
              Phone Number
            </label>
            <div className="relative mt-1">
              <FaPhone className="absolute left-3 top-3 text-green-400" />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+2376XXXXXXXX"
                className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            {isLoading ? "Creating account..." : "Register"}
          </button>
          <div className="flex justify-start"><p>Already have an account ? <a href="/signin" className="text-green-300 hover:text-green-800">Sign In</a></p></div>
        </form>
      </main>
    </div>
  );
}
