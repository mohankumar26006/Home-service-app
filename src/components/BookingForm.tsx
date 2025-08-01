import React, { useState } from 'react';
import { Calendar, Clock, Repeat, Plus, Minus } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { timeSlots } from '../data/services';

export default function BookingForm() {
  const { state, selectDate, selectTime, selectRepeatOption, toggleAddOn, getTotalPrice, submitBooking } = useBooking();
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBooking();
    alert('Booking submitted successfully! You can check your booking history.');
  };

  const generateCalendarDays = () => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === month;
      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today && !isToday;
      const dateStr = date.toISOString().split('T')[0];
      const isSelected = state.selectedDate === dateStr;
      
      days.push({
        date,
        dateStr,
        isCurrentMonth,
        isToday,
        isPast,
        isSelected,
      });
    }
    
    return days;
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(selectedMonth);
    newMonth.setMonth(selectedMonth.getMonth() + (direction === 'next' ? 1 : -1));
    setSelectedMonth(newMonth);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Calendar Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Select Date
          </h3>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateMonth('prev')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-medium text-gray-700 min-w-[120px] text-center">
              {formatMonthYear(selectedMonth)}
            </span>
            <button
              type="button"
              onClick={() => navigateMonth('next')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {generateCalendarDays().map((day, index) => (
            <button
              key={index}
              type="button"
              onClick={() => !day.isPast && selectDate(day.dateStr)}
              disabled={day.isPast}
              className={`
                p-2 text-sm rounded-lg transition-all duration-200 min-h-[44px] flex items-center justify-center
                ${day.isCurrentMonth ? 'text-gray-800' : 'text-gray-400'}
                ${day.isToday ? 'bg-blue-100 text-blue-600 font-semibold' : ''}
                ${day.isSelected ? 'bg-blue-500 text-white' : ''}
                ${day.isPast ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}
                ${day.isSelected ? 'hover:bg-blue-600' : ''}
              `}
            >
              {day.date.getDate()}
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Select Time
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {timeSlots.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => selectTime(time)}
              className={`
                py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px]
                ${state.selectedTime === time
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Repeat Options Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <Repeat className="w-5 h-5" />
          Repeat Options
        </h3>
        <div className="space-y-3">
          {[
            { value: 'none', label: 'No Repeat' },
            { value: 'daily', label: 'Every Day' },
            { value: 'weekly', label: 'Every Week' },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="repeat"
                value={option.value}
                checked={state.repeatOption === option.value}
                onChange={(e) => selectRepeatOption(e.target.value as 'none' | 'daily' | 'weekly')}
                className="w-4 h-4 text-blue-500 focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Add-ons Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Add-on Services</h3>
        <div className="space-y-4">
          {state.addOns.map((addon) => (
            <div
              key={addon.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  className={`
                    w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
                    ${addon.selected
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'border-gray-300 hover:border-blue-500'
                    }
                  `}
                >
                  {addon.selected && <Plus className="w-4 h-4" />}
                </button>
                <span className="text-gray-700 font-medium">{addon.name}</span>
              </div>
              <span className="text-blue-600 font-semibold">+₹{addon.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Total Price */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-medium">Total Amount:</span>
          <span className="text-2xl font-bold">₹{getTotalPrice()}</span>
        </div>
        <button
          type="submit"
          disabled={!state.selectedDate || !state.selectedTime}
          className="w-full bg-white text-blue-600 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
        >
          Book Now
        </button>
      </div>
    </form>
  );
}