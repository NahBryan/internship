import React, { useEffect, useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdEco, MdRecycling, MdPublic } from "react-icons/md";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const togglePassword = () => setShowPassword(!showPassword);
  useEffect(() => {
    const rawUser = localStorage.getItem("cityclean_user");
    const token = localStorage.getItem("cityclean_token");

    if (rawUser && token) {
      try {
        const storedUser = JSON.parse(rawUser);

        if (storedUser.role === "admin") {
          navigate("/admindashboard");
        } else if (storedUser.role === "collector") {
          navigate("/collectordashboard");
        } else {
          navigate("/citizenportal");
        }

        toast({
          title: "Welcome back!",
          variant: "success",
          description: "You have successfully logged in.",
        });
      } catch (err) {
        console.error("Invalid JSON in cityclean_user:", err);
        localStorage.removeItem("cityclean_user"); // optional cleanup
        localStorage.removeItem("cityclean_token"); // optional cleanup
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      const storedUser = JSON.parse(localStorage.getItem("cityclean_user"));
      if (storedUser.role === "admin") {
        navigate("/admindashboard");
      } else if (storedUser.role === "collector") {
        navigate("/collectordashboard");
      } else {
        navigate("/citizenportal");
      }
      toast({
        title: "Welcome back!",
        variant: "success",
        description: "You have successfully logged in.",
      });
    } else {
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-green-900 tracking-tight mb-2">
          CITYCLEAN <span className="text-green-600">2</span>
          <span className="text-red-600">3</span>
          <span className="text-yellow-500">7</span>
        </h1>
        <p className="text-green-600 font-medium mb-6">
          Smart City Waste Management Platform
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <MdEco className="text-green-600" /> Eco-Friendly
          </div>
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <MdRecycling className="text-blue-500" /> Smart Recycling
          </div>
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <MdPublic className="text-yellow-600" /> Sustainable Future
          </div>
        </div>
      </header>

      {/* Login Card */}
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-200 p-8">
        <div className="flex justify-center mb-4">
          <div className="bg-purple-100 p-4 rounded-full">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                fill="#8B5CF6"
              />
              <path
                d="M12 14C7.58172 14 4 17.5817 4 22H20C20 17.5817 16.4183 14 12 14Z"
                fill="#8B5CF6"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-center text-2xl font-semibold text-green-800 mb-6">
          Welcome Back!
        </h2>

        {/* Role Selector */}
        <div className="flex justify-center items-center gap-2 mb-6">
          <span className="text-green-600 font-medium">
            Signing in as : {email}{" "}
          </span>
        </div>

        {/* Login Form */}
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

          <div>
            <label className="block text-sm font-medium text-green-700">
              Password
            </label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-3 text-green-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-3 text-green-400 hover:text-green-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-green-600">
              <input type="checkbox" className="h-4 w-4 text-green-600" />
              Remember me
            </label>
            <a
              href="/forgotpassword"
              className="text-green-600 hover:underline font-medium"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            {!isLoading ? "Sign In" : "Signing in..."}
          </button>
          <div>
            <p>
              Don't yet have an account ?{" "}
              <a href="/signup" className="text-green-300 hover:text-green-700">
                Sign Up
              </a>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}
