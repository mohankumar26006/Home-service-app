import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { services } from '../data/services';
import CategoryCard from '../components/CategoryCard';

export default function Services() {
  const navigate = useNavigate();
  const { selectService } = useBooking();

  const handleServiceSelect = (service: any) => {
    selectService(service);
    navigate('/booking');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-md mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-xl font-bold text-gray-800">Select Service</h1>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="text-sm font-medium text-gray-600">4.8</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Which service do you need?
          </h2>
          <p className="text-gray-600">
            Choose from our wide range of professional services
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => handleServiceSelect(service)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 active:scale-95"
            >
              <div className={`${service.color} rounded-full p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto`}>
                <div className="w-8 h-8 text-white">
                  {/* Icon placeholder - in real app, you'd use the actual icon */}
                  <div className="w-full h-full bg-white bg-opacity-30 rounded"></div>
                </div>
              </div>
              <h3 className="text-gray-800 font-semibold text-center text-lg mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600 text-sm text-center mb-3">
                {service.description}
              </p>
              <div className="text-center">
                <span className="text-blue-600 font-bold text-lg">₹{service.price}</span>
                <span className="text-gray-500 text-sm ml-1">starting</span>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Services */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
            Most Popular
          </h3>
          <div className="space-y-4">
            {services.slice(0, 3).map((service) => (
              <div
                key={service.id}
                onClick={() => handleServiceSelect(service)}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 active:scale-95 flex items-center gap-4"
              >
                <div className={`${service.color} rounded-full p-3 w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                  <div className="w-6 h-6 text-white">
                    <div className="w-full h-full bg-white bg-opacity-30 rounded"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{service.name}</h4>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-blue-600 font-bold">₹{service.price}</div>
                  <div className="text-gray-500 text-sm">starting</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}