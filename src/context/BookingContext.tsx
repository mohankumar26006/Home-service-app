import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface Service {
  id: string;
  name: string;
  icon: string;
  price: number;
  description: string;
  color: string;
}

interface AddOn {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

interface Booking {
  id: string;
  service: Service;
  date: string;
  time: string;
  repeatOption: 'none' | 'daily' | 'weekly';
  addOns: AddOn[];
  totalPrice: number;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  worker: {
    id: string;
    name: string;
    avatar: string;
  };
  createdAt: string;
  review?: {
    rating: number;
    comment: string;
    createdAt: string;
  };
}

interface BookingState {
  selectedService: Service | null;
  selectedDate: string;
  selectedTime: string;
  repeatOption: 'none' | 'daily' | 'weekly';
  addOns: AddOn[];
  bookingHistory: Booking[];
}

interface BookingContextType {
  state: BookingState;
  selectService: (service: Service) => void;
  selectDate: (date: string) => void;
  selectTime: (time: string) => void;
  selectRepeatOption: (option: 'none' | 'daily' | 'weekly') => void;
  toggleAddOn: (addOnId: string) => void;
  getTotalPrice: () => number;
  resetBooking: () => void;
  submitBooking: () => void;
  submitReview: (bookingId: string, rating: number, comment: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

type BookingAction =
  | { type: 'SELECT_SERVICE'; payload: Service }
  | { type: 'SELECT_DATE'; payload: string }
  | { type: 'SELECT_TIME'; payload: string }
  | { type: 'SELECT_REPEAT'; payload: 'none' | 'daily' | 'weekly' }
  | { type: 'TOGGLE_ADDON'; payload: string }
  | { type: 'RESET_BOOKING' }
  | { type: 'SUBMIT_BOOKING' }
  | { type: 'SUBMIT_REVIEW'; payload: { bookingId: string; rating: number; comment: string } };

const getAddOnsForService = (serviceId: string): AddOn[] => {
  if (serviceId === '1' || serviceId === '8') { // Cleaning or Maid
    return [
      { id: '1', name: 'Deep Kitchen Cleaning', price: 15, selected: false },
      { id: '2', name: 'Bathroom Deep Clean', price: 12, selected: false },
      { id: '3', name: 'Window Cleaning', price: 10, selected: false },
      { id: '4', name: 'Appliance Cleaning', price: 18, selected: false },
      { id: '5', name: 'Carpet Cleaning', price: 25, selected: false },
    ];
  }
  return [];
};

const mockBookingHistory: Booking[] = [
  {
    id: '1',
    service: {
      id: '1',
      name: 'Cleaning',
      icon: 'Sparkles',
      price: 50,
      description: 'Professional home cleaning service',
      color: 'bg-blue-500',
    },
    date: '2024-01-15',
    time: '10:00',
    repeatOption: 'none',
    addOns: [
      { id: '1', name: 'Deep Kitchen Cleaning', price: 15, selected: true },
      { id: '2', name: 'Bathroom Deep Clean', price: 12, selected: true },
    ],
    totalPrice: 77,
    status: 'completed',
    worker: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    createdAt: '2024-01-10T10:00:00Z',
    review: {
      rating: 5,
      comment: 'Excellent service! Very thorough cleaning and professional attitude.',
      createdAt: '2024-01-15T16:00:00Z',
    },
  },
  {
    id: '2',
    service: {
      id: '8',
      name: 'Maid',
      icon: 'Home',
      price: 45,
      description: 'Regular housekeeping service',
      color: 'bg-rose-500',
    },
    date: '2024-01-20',
    time: '14:00',
    repeatOption: 'weekly',
    addOns: [
      { id: '3', name: 'Window Cleaning', price: 10, selected: true },
    ],
    totalPrice: 55,
    status: 'completed',
    worker: {
      id: '2',
      name: 'Maria Garcia',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    createdAt: '2024-01-18T09:00:00Z',
  },
  {
    id: '3',
    service: {
      id: '1',
      name: 'Cleaning',
      icon: 'Sparkles',
      price: 50,
      description: 'Professional home cleaning service',
      color: 'bg-blue-500',
    },
    date: '2024-01-25',
    time: '11:00',
    repeatOption: 'none',
    addOns: [],
    totalPrice: 50,
    status: 'in-progress',
    worker: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    createdAt: '2024-01-23T14:00:00Z',
  },
];
const initialState: BookingState = {
  selectedService: null,
  selectedDate: '',
  selectedTime: '',
  repeatOption: 'none',
  addOns: [],
  bookingHistory: mockBookingHistory,
};

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SELECT_SERVICE':
      return { 
        ...state, 
        selectedService: action.payload,
        addOns: getAddOnsForService(action.payload.id)
      };
    case 'SELECT_DATE':
      return { ...state, selectedDate: action.payload };
    case 'SELECT_TIME':
      return { ...state, selectedTime: action.payload };
    case 'SELECT_REPEAT':
      return { ...state, repeatOption: action.payload };
    case 'TOGGLE_ADDON':
      return {
        ...state,
        addOns: state.addOns.map(addon =>
          addon.id === action.payload
            ? { ...addon, selected: !addon.selected }
            : addon
        ),
      };
    case 'SUBMIT_BOOKING':
      if (!state.selectedService) return state;
      
      const newBooking: Booking = {
        id: Date.now().toString(),
        service: state.selectedService,
        date: state.selectedDate,
        time: state.selectedTime,
        repeatOption: state.repeatOption,
        addOns: state.addOns.filter(addon => addon.selected),
        totalPrice: state.selectedService.price + state.addOns
          .filter(addon => addon.selected)
          .reduce((sum, addon) => sum + addon.price, 0),
        status: 'pending',
        worker: {
          id: '1',
          name: 'Sarah Johnson',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
        },
        createdAt: new Date().toISOString(),
      };
      
      return {
        ...initialState,
        bookingHistory: [newBooking, ...state.bookingHistory],
      };
    case 'SUBMIT_REVIEW':
      return {
        ...state,
        bookingHistory: state.bookingHistory.map(booking =>
          booking.id === action.payload.bookingId
            ? {
                ...booking,
                review: {
                  rating: action.payload.rating,
                  comment: action.payload.comment,
                  createdAt: new Date().toISOString(),
                },
              }
            : booking
        ),
      };
    case 'RESET_BOOKING':
      return { ...initialState, bookingHistory: state.bookingHistory };
    default:
      return state;
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const selectService = (service: Service) => {
    dispatch({ type: 'SELECT_SERVICE', payload: service });
  };

  const selectDate = (date: string) => {
    dispatch({ type: 'SELECT_DATE', payload: date });
  };

  const selectTime = (time: string) => {
    dispatch({ type: 'SELECT_TIME', payload: time });
  };

  const selectRepeatOption = (option: 'none' | 'daily' | 'weekly') => {
    dispatch({ type: 'SELECT_REPEAT', payload: option });
  };

  const toggleAddOn = (addOnId: string) => {
    dispatch({ type: 'TOGGLE_ADDON', payload: addOnId });
  };

  const getTotalPrice = () => {
    const basePrice = state.selectedService?.price || 0;
    const addOnPrice = state.addOns
      .filter(addon => addon.selected)
      .reduce((sum, addon) => sum + addon.price, 0);
    return basePrice + addOnPrice;
  };

  const submitBooking = () => {
    dispatch({ type: 'SUBMIT_BOOKING' });
  };

  const submitReview = (bookingId: string, rating: number, comment: string) => {
    dispatch({ type: 'SUBMIT_REVIEW', payload: { bookingId, rating, comment } });
  };
  const resetBooking = () => {
    dispatch({ type: 'RESET_BOOKING' });
  };

  return (
    <BookingContext.Provider
      value={{
        state,
        selectService,
        selectDate,
        selectTime,
        selectRepeatOption,
        toggleAddOn,
        getTotalPrice,
        submitBooking,
        submitReview,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}