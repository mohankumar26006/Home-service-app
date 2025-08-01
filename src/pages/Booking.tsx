import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Star, Award } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { mockWorker } from '../data/services';
import BookingForm from '../components/BookingForm';

export default function Booking() {
  const navigate = useNavigate();
  const { state } = useBooking();

  const handleBack = () => {
    navigate('/services');
  };

  if (!state.selectedService) {
    navigate('/services');
    return null;
  }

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
            <h1 className="text-xl font-bold text-gray-800">Book Service</h1>
            <div className="w-8"></div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {/* Selected Service */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className={`${state.selectedService.color} rounded-full p-3 w-12 h-12 flex items-center justify-center`}>
              <div className="w-6 h-6 text-white">
                <div className="w-full h-full bg-white bg-opacity-30 rounded"></div>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {state.selectedService.name}
              </h2>
              <p className="text-gray-600">{state.selectedService.description}</p>
            </div>
          </div>
          <div className="text-blue-600 font-bold text-lg">
            ₹{state.selectedService.price} starting price
          </div>
        </div>

        {/* Worker Profile */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Service Provider</h3>
          <div className="flex items-center gap-4">
            <img
              src={mockWorker.avatar}
              alt={mockWorker.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">{mockWorker.name}</h4>
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium">{mockWorker.rating}</span>
                <span className="text-sm text-gray-500">({mockWorker.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-600">{mockWorker.experience} experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <BookingForm />
      </div>
    </div>
  );
}