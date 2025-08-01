import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import BookingHistory from './pages/BookingHistory';
import UserSignup from './pages/UserSignup';
import UserLogin from './pages/UserLogin';
import WorkerSignup from './pages/WorkerSignup';
import WorkerLogin from './pages/WorkerLogin';

function App() {
  return (
    <BookingProvider>
      <Router>
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/booking-history" element={<BookingHistory />} />
            <Route path="/signup-user" element={<UserSignup />} />
            <Route path="/login-user" element={<UserLogin />} />
            <Route path="/signup-worker" element={<WorkerSignup />} />
            <Route path="/login-worker" element={<WorkerLogin />} />
          </Routes>
        </div>
      </Router>
    </BookingProvider>
  );
}

export default App;