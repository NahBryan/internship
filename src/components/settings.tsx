import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
export default function Settings() {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [imageLoaded, setImageLoaded] = useState({});
  const resendRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const steps = [
    { id: 0, title: "Signal Your Collection" },
    { id: 1, title: "Fill in Info" },
    { id: 2, title: "Select Location" },
    { id: 3, title: "Submit" },
    { id: 4, title: "Check Your Collection" },
    { id: 5, title: "Verify your Collection Schedule" },
  ];

  // Simulating localStorage for demo purposes
  useEffect(() => {
    const savedStep = localStorage.getItem("collection_step");
    if (savedStep) setStep(Number(savedStep));
  }, []);

  useEffect(() => {
    localStorage.setItem("collection_step", String(step));
  }, [step]);

  useEffect(() => {
    if (resendCooldown <= 0) {
      if (resendRef.current) {
        window.clearInterval(resendRef.current);
        resendRef.current = null;
      }
      return;
    }

    resendRef.current = window.setInterval(() => {
      setResendCooldown((s) => {
        if (s <= 1) {
          if (resendRef.current) {
            window.clearInterval(resendRef.current);
            resendRef.current = null;
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (resendRef.current) {
        window.clearInterval(resendRef.current);
        resendRef.current = null;
      }
    };
  }, [resendCooldown]);

  async function handleNext() {
    if (step === steps.length - 1) {
      localStorage.removeItem("collection_step");
      if (user) {
        if (user.role === "admin") {
          navigate("/admindashboard");
        } else if (user.role === "collector") {
          navigate("/collectordashboard");
        } else {
          navigate("/citizenportal");
        }
      }
      return;
    }
    setStep((s) => s + 1);
  }

  function handleBack() {
    if (step === 0) return;
    setStep((s) => s - 1);
  }

  const handleImageLoad = (stepId) => {
    setImageLoaded((prev) => ({ ...prev, [stepId]: true }));
  };

  const StepIndicator = () => (
    <div className="w-full max-w-6xl mx-auto mb-4 sm:mb-6 lg:mb-8 px-2 sm:px-4">
      {/* Mobile: Simplified indicator */}
      <div className="block sm:hidden">
        <div className="flex items-center justify-center space-x-2 mb-3">
          <div className="text-sm font-medium text-green-700">
            Step {step + 1} of {steps.length}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <div className="text-center mt-2">
          <h3 className="text-sm font-medium text-gray-900">
            {steps[step].title}
          </h3>
        </div>
      </div>

      {/* Tablet and Desktop: Full step indicator */}
      <div className="hidden sm:block">
        <div className="flex items-center justify-between">
          {steps.map((s, idx) => {
            const completed = idx < step;
            const active = idx === step;
            return (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center font-semibold text-sm lg:text-base transition-all duration-300 ${
                      completed
                        ? "bg-green-600 text-white shadow-lg"
                        : active
                          ? "border-2 border-green-600 text-green-800 bg-green-50"
                          : "border-2 border-gray-300 bg-white text-gray-500"
                    }`}
                    role="button"
                    aria-label={`Step ${idx + 1}: ${s.title}`}
                    aria-current={active ? "step" : undefined}
                  >
                    {completed ? "✓" : idx + 1}
                  </div>
                  <div className="mt-2 text-xs lg:text-sm text-gray-600 text-center max-w-[100px] lg:max-w-none">
                    {s.title}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={`h-0.5 lg:h-1 flex-1 mx-2 transition-all duration-500 ${
                      idx < step ? "bg-green-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const StepContent = () => {
    const imageClasses =
      "w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto rounded-lg shadow-md";
    const textClasses =
      "text-gray-800 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed";

    switch (step) {
      case 0:
        return (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div
                className={`${imageClasses} ${!imageLoaded[0] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[0] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[0] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 092340.png"
                  alt="Signal your collection interface"
                  onLoad={() => handleImageLoad(0)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center px-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-2">
                Start Your Collection Request
              </h3>
              <p className={textClasses}>
                Begin by signaling your waste collection needs through our
                intuitive interface.
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 px-4">
            <div className="relative flex-shrink-0">
              <div
                className={`${imageClasses} ${!imageLoaded[1] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[1] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[1] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 092736.png"
                  alt="Collection form interface"
                  onLoad={() => handleImageLoad(1)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left max-w-md">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-3">
                Provide Collection Details
              </h3>
              <p className={`${textClasses} text-green-700`}>
                Fill the form by choosing your waste type and specifying the
                amount of material to be collected. This helps our team prepare
                the right equipment for your pickup.
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div
                className={`${imageClasses} ${!imageLoaded[2] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[2] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[2] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 092937.png"
                  alt="Map location selection interface"
                  onLoad={() => handleImageLoad(2)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center px-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-2">
                Select Your Location
              </h3>
              <p className={textClasses}>
                Pin your exact location on the map to ensure accurate pickup
                service.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div
                className={`${imageClasses} ${!imageLoaded[3] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[3] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[3] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 103156.png"
                  alt="Submit collection request interface"
                  onLoad={() => handleImageLoad(3)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center px-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-2">
                Submit Your Request
              </h3>
              <p className={textClasses}>
                Review and submit your collection request. You'll receive
                confirmation shortly.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 px-4">
            <div className="relative flex-shrink-0">
              <div
                className={`${imageClasses} ${!imageLoaded[4] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[4] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[4] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 093134.png"
                  alt="Collection status tracking interface"
                  onLoad={() => handleImageLoad(4)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left max-w-md">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-3">
                Track Your Collections
              </h3>
              <div className={`${textClasses} space-y-2`}>
                <p>
                  All your collection requests are visible on the map with
                  color-coded status:
                </p>
                <div className="space-y-1 text-sm sm:text-base">
                  <div className="flex items-center justify-center lg:justify-start space-x-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <span>
                      <span className="font-medium text-green-600">Green:</span>{" "}
                      Collected waste
                    </span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span>
                      <span className="font-medium text-blue-600">Blue:</span>{" "}
                      Assigned but not collected
                    </span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start space-x-2">
                    <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                    <span>
                      <span className="font-medium text-red-600">Red:</span>{" "}
                      Unassigned waste
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div
                className={`${imageClasses} ${!imageLoaded[5] ? "bg-gray-200 animate-pulse" : ""}`}
                style={{ minHeight: !imageLoaded[5] ? "200px" : "auto" }}
              >
                <img
                  className={`${imageClasses} transition-opacity duration-300 ${imageLoaded[5] ? "opacity-100" : "opacity-0"}`}
                  src="/Screenshot 2025-09-16 104133.png"
                  alt="Verify collection schedule interface"
                  onLoad={() => handleImageLoad(5)}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center px-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-green-800 mb-2">
                Verify Your Schedule
              </h3>
              <p className={textClasses}>
                Confirm your collection schedule and receive notifications about
                pickup times.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 flex items-start justify-center py-6 sm:py-8 lg:py-12 px-3 sm:px-4 lg:px-6">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8 lg:mb-10 text-center px-2 sm:px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-green-900 leading-tight">
            How To Get Started
          </h1>
          <p className="text-green-700 mt-2 sm:mt-3 text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Signal your collection in a few simple steps — secure, fast, and
            environmentally friendly
          </p>
        </div>

        <StepIndicator />

        {/* Main Content Card */}
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl lg:shadow-2xl p-4 sm:p-6 lg:p-8 xl:p-10 border border-green-200 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0.0, 0.2, 1],
              }}
              className="min-h-[250px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-[400px] flex items-center justify-center"
            >
              <StepContent />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-6 sm:mt-8 lg:mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <button
              onClick={handleBack}
              disabled={step === 0}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-3.5 rounded-lg sm:rounded-xl font-medium transition-all duration-200 ${
                step === 0
                  ? "border-2 border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed"
                  : "border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100"
              }`}
              aria-label="Go to previous step"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Back</span>
            </button>

            <div className="flex-1 text-center text-xs sm:text-sm text-gray-500 px-4">
              {step === steps.length - 1
                ? "Complete tutorial"
                : "Continue to next step"}
            </div>

            <button
              onClick={handleNext}
              disabled={isLoading}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-3.5 rounded-lg sm:rounded-xl font-medium transition-all duration-200 ${
                isLoading
                  ? "bg-green-400 text-white cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700 active:bg-green-800 shadow-md hover:shadow-lg"
              }`}
              aria-label={
                step === steps.length - 1
                  ? "Complete tutorial"
                  : "Go to next step"
              }
            >
              <span className="text-sm sm:text-base">
                {step === steps.length - 1 ? "Complete" : "Next"}
              </span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Footer hint for mobile */}
        <div className="mt-4 sm:mt-6 text-center text-xs text-green-600 sm:hidden">
          Swipe or tap to navigate between steps
        </div>
      </div>
    </div>
  );
}
