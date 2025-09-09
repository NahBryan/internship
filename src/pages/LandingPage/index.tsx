import React, { useState, useEffect } from "react";
import {
  FaLeaf,
  FaTruck,
  FaRecycle,
  FaGlobe,
  FaChartBar,
  FaIndustry,
  FaUsers,
  FaArrowRight,
  FaExternalLinkAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import {
  HiSparkles,
  HiLightBulb,
} from "react-icons/hi";
import {
  IoLeafOutline,
  IoRocketSharp,
} from "react-icons/io5";
export default function CityCleanLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    tons: 0,
    cities: 0,
    lives: 0
  });
  const [animatedImpact, setAnimatedImpact] = useState({
    co2: 0,
    diverted: 0,
    jobs: 0,
    families: 0
  });

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Counter animations
  const animateCounter = (target, setValue, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
  };

  // Trigger animations when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      animateCounter(200, (val) => setAnimatedStats(prev => ({ ...prev, tons: val })));
      animateCounter(10, (val) => setAnimatedStats(prev => ({ ...prev, cities: val })));
      animateCounter(100, (val) => setAnimatedStats(prev => ({ ...prev, lives: val })));
      
      animateCounter(180, (val) => setAnimatedImpact(prev => ({ ...prev, co2: val })));
      animateCounter(50, (val) => setAnimatedImpact(prev => ({ ...prev, diverted: val })));
      animateCounter(200, (val) => setAnimatedImpact(prev => ({ ...prev, jobs: val })));
      animateCounter(20, (val) => setAnimatedImpact(prev => ({ ...prev, families: val })));
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#impact", label: "Impact" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" }
  ];

  const services = [
    {
      icon: FaTruck,
      title: "Smart Collection",
      description: "AI-powered route optimization and real-time tracking ensure efficient waste collection with minimal environmental impact.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: FaRecycle,
      title: "Advanced Recycling",
      description: "State-of-the-art recycling facilities that process multiple waste streams and convert them into valuable resources.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: FaGlobe,
      title: "Carbon Neutral",
      description: "Our operations are fully carbon neutral, contributing to global climate goals while managing waste responsibly.",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: FaChartBar,
      title: "Data Analytics",
      description: "Comprehensive reporting and analytics help communities track their environmental impact and optimize waste reduction.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: FaIndustry,
      title: "Industrial Solutions",
      description: "Specialized waste management for businesses and industries, ensuring compliance and sustainability goals are met.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: FaUsers,
      title: "Community Programs",
      description: "Educational initiatives and community partnerships that promote environmental awareness and sustainable practices.",
      gradient: "from-indigo-500 to-purple-500"
    }
  ];

  const impactStats = [
    { value: animatedImpact.co2, suffix: "M", label: "Tons CO₂ Reduced", icon: IoLeafOutline },
    { value: animatedImpact.diverted, suffix: "%", label: "Waste Diverted", icon: FaRecycle },
    { value: animatedImpact.jobs, suffix: "+", label: "Green Jobs Created", icon: FaUsers },
    { value: animatedImpact.families, suffix: "K", label: "Families Educated", icon: HiLightBulb }
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: "#", color: "hover:text-blue-600" },
    { icon: FaTwitter, href: "#", color: "hover:text-blue-400" },
    { icon: FaInstagram, href: "#", color: "hover:text-pink-500" },
    { icon: FaLinkedinIn, href: "#", color: "hover:text-blue-700" }
  ];

  const ScrollToSection = ({ href, children, ...props }) => {
    const handleClick = (e) => {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };
    return (
      <a href={href} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-green-100' 
          : 'bg-white/90 backdrop-blur-md'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <FaLeaf className="text-lg" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                City Clean
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <ScrollToSection
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 group-hover:w-full transition-all duration-300"></span>
                </ScrollToSection>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="/signin"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get Started
              <FaArrowRight className="text-sm" />
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-700 hover:text-green-600 hover:bg-green-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-green-100 shadow-lg">
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <ScrollToSection
                    key={item.href}
                    href={item.href}
                    className="block text-gray-700 hover:text-green-600 font-medium py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </ScrollToSection>
                ))}
                <a
                  href="/signin"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-semibold mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                  <FaArrowRight className="text-sm" />
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-16">
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-teal-200/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Creating a{" "}
                <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Sustainable Future
                </span>{" "}
                Through Smart Waste Management
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                Join us in revolutionizing waste management with innovative solutions that protect our planet and build cleaner communities for future generations.
              </p>

              {/* Hero Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <ScrollToSection
                  href="#services"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-semibold text-lg hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Explore Solutions
                  <IoRocketSharp className="text-xl" />
                </ScrollToSection>
                
                <ScrollToSection
                  href="#about"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-green-500 text-green-600 rounded-full font-semibold text-lg hover:bg-green-500 hover:text-white transform hover:scale-105 transition-all duration-200"
                >
                  Learn More
                  <FaExternalLinkAlt className="text-sm" />
                </ScrollToSection>
              </div>

              {/* Hero Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">
                    {animatedStats.tons}K+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Tons Recycled</div>
                </div>
                
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">
                    {animatedStats.cities}+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Cities Served</div>
                </div>
                
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">
                    {animatedStats.lives}K+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Lives Impacted</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto lg:max-w-none">
                <div className="aspect-square bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <FaRecycle className="text-8xl md:text-9xl text-green-500 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                  <HiSparkles className="text-2xl" />
                </div>
                
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce delay-1000">
                  <IoLeafOutline className="text-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-50/30 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Sustainable Solutions
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive waste management services designed to create a cleaner, greener world for everyone.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200 transform hover:scale-105"
                >
                  {/* Top Border */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} rounded-t-3xl`}></div>
                  
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-2xl" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 group-hover:gap-3 transition-all duration-300"
                  >
                    Learn More
                    <FaArrowRight className="text-sm" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 bg-gradient-to-r from-green-800 via-emerald-700 to-teal-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute top-40 right-20 w-48 h-48 border border-white/10 rounded-full"></div>
          <div className="absolute bottom-20 left-1/3 w-24 h-24 border border-white/30 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 border border-white/15 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Our Environmental Impact
            </h2>
            <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
              Making a measurable difference in creating a sustainable future through innovative waste management.
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="mb-4">
                    <Icon className="text-4xl mx-auto text-green-200" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.value.toLocaleString()}{stat.suffix}
                  </div>
                  <div className="text-green-100 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Make a Difference?
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            Join thousands of communities already creating a positive environmental impact with our sustainable waste management solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <ScrollToSection
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-semibold text-lg hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start Your Journey
              <IoRocketSharp className="text-xl" />
            </ScrollToSection>
            
            <ScrollToSection
              href="#services"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-green-500 text-green-600 rounded-full font-semibold text-lg hover:bg-green-500 hover:text-white transform hover:scale-105 transition-all duration-200"
            >
              View All Services
              <FaArrowRight className="text-sm" />
            </ScrollToSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center shadow-lg">
                  <FaLeaf className="text-xl" />
                </div>
                <span className="text-2xl font-bold">City Clean</span>
              </div>
              
              <p className="text-green-100 mb-6 leading-relaxed max-w-md">
                Leading the way in sustainable waste management solutions for a cleaner, greener future. Together, we're building a world where waste becomes a resource.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-green-600 ${social.color} transition-all duration-300 transform hover:scale-110`}
                    >
                      <Icon className="text-lg" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold text-green-300 mb-6">Services</h3>
              <div className="space-y-3">
                {['Smart Collection', 'Advanced Recycling', 'Industrial Solutions', 'Community Programs'].map((service) => (
                  <a
                    key={service}
                    href="#"
                    className="block text-green-100 hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-xl font-bold text-green-300 mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="text-green-300 mt-1" />
                  <div>
                    <div className="text-green-100">Email</div>
                    <div className="text-white">hello@cityclean.cm</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FaPhone className="text-green-300 mt-1" />
                  <div>
                    <div className="text-green-100">Phone</div>
                    <div className="text-white">(+237) 651-241-567</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-green-300 mt-1" />
                  <div>
                    <div className="text-green-100">Address</div>
                    <div className="text-white">Deido, Rue Meno<br/>City Clean, EC 12345</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-green-700 pt-8 text-center">
            <p className="text-green-200">
              © 2025 City Clean. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}