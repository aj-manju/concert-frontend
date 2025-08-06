import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './pages/Navbar';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import BookConcert from './pages/BookConcert';
import BookingConfirm from './pages/BookingConfirm';
import AdminDashboard from './components/Admin/AdminDashboard';
import AdminConcertList from './components/Admin/AdminConcertList';
import CreateConcert from './components/Admin/CreateConcert';
import UpdateConcert from './components/Admin/UpdateConcert';
import DeleteConcert from './components/Admin/DeleteConcert';
import AllBookings from './components/Admin/AllBookings';
import MyBookings from './components/User/MyBookings';
import UserConcertList from './components/User/UserConcertList';



 

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/home" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/book/:id" element={<BookConcert />} />
        <Route path="/booking/confirm/:id" element={<BookingConfirm />} />
        {/* Admin Routes */ }
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/concerts" element={<AdminConcertList />} />
        <Route path="/admin/CreateConcert" element={<CreateConcert />} />
        <Route path="/update_concert/:id" element={<UpdateConcert />} />
        <Route path="/delete_concert/:id" element={<DeleteConcert />} />
        <Route path="/admin/allbookings" element={<AllBookings />} />

        {/* User Routes */ }
        <Route path="/user/bookings" element={<MyBookings />} />
        <Route path="/user/concerts" element={<UserConcertList />} />

      </Routes>
    </Router>
  );
}

export default App;
