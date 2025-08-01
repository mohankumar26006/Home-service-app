import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Clock, User, MessageCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import ReviewModal from '../components/ReviewModal';

export default function BookingHistory() {
  const navigate = useNavigate();
  const { state, submitReview } = useBooking();
  const [reviewModal, setReviewModal] = useState<{
    isOpen: boolean;
    bookingId: string;
    workerName: string;
    serviceName: string;
  }>({
    isOpen: false,
    bookingId: '',
    workerName: '',
    serviceName: '',
  });

  const handleBack = () => {
    navigate('/');
  };

  const openReviewModal = (bookingId: string, workerName: string, serviceName: string) => {
    setReviewModal({
      isOpen: true,
      bookingId,
      workerName,
      serviceName,
    });
  };

  const closeReviewModal = () => {
    setReviewModal({
      isOpen: false,
      bookingId: '',
      workerName: '',
      serviceName: '',
    });
  };

  const handleReviewSubmit = (rating: number, comment: string) => {
    submitReview(reviewModal.bookingId, rating, comment);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
            <h1 className="text-xl font-bold text-gray-800">Booking History</h1>
            <div className="w-8"></div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {state.bookingHistory.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Bookings Yet</h3>
            <p className="text-gray-500 mb-6">Start booking services to see your history here</p>
            <button
              onClick={() => navigate('/services')}
              className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors"
            >
              Book a Service
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {state.bookingHistory.map((booking) => (
              <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-lg">
                {/* Service Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${booking.service.color} rounded-full p-2 w-10 h-10 flex items-center justify-center`}>
                      <div className="w-5 h-5 text-white">
                        <div className="w-full h-full bg-white bg-opacity-30 rounded"></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{booking.service.name}</h3>
                      <p className="text-sm text-gray-600">₹{booking.totalPrice}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>

                {/* Booking Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(booking.date)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{booking.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>{booking.worker.name}</span>
                  </div>
                </div>

                {/* Add-ons */}
                {booking.addOns.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Add-ons:</p>
                    <div className="flex flex-wrap gap-2">
                      {booking.addOns.map((addon) => (
                        <span
                          key={addon.id}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {addon.name} (+₹{addon.price})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Review Section */}
                {booking.status === 'completed' && (
                  <div className="border-t pt-4">
                    {booking.review ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">Your Review:</span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= booking.review!.rating
                                    ? 'text-yellow-500 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        {booking.review.comment && (
                          <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                            "{booking.review.comment}"
                          </p>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => openReviewModal(booking.id, booking.worker.name, booking.service.name)}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Write a Review</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={reviewModal.isOpen}
        onClose={closeReviewModal}
        onSubmit={handleReviewSubmit}
        workerName={reviewModal.workerName}
        serviceName={reviewModal.serviceName}
      />
    </div>
  );
}