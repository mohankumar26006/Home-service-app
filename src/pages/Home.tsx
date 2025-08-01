import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Clock, History } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import { services } from '../data/services';

export default function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/services');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-md mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">HomeEase</h1>
            <div className="flex items-center gap-4">
              <Link
                to="/booking-history"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                title="Booking History"
              >
                <History className="w-5 h-5 text-gray-600" />
              </Link>
              <Link
                to="/login-user"
                className="text-blue-600 font-medium hover:text-blue-700 transition-colors"
              >
                Login
              </Link>
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-gray-600">4.8</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
            Easy, reliable way to take care of your home
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Book trusted professionals for all your home service needs
          </p>
          
          {/* Features */}
          <div className="flex justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-gray-700">Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">On-time</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-gray-700">Rated</span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Our Services
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {services.slice(0, 8).map((service) => (
              <CategoryCard
                key={service.id}
                name={service.name}
                icon={service.icon}
                color={service.color}
                onClick={handleGetStarted}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 mx-auto min-h-[56px]"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-blue-600">50K+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-green-600">1000+</div>
            <div className="text-sm text-gray-600">Service Providers</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-purple-600">24/7</div>
            <div className="text-sm text-gray-600">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}