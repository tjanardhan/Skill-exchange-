import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Browse from './pages/Browse';
import MySkills from './pages/MySkills';
import AddSkill from './pages/AddSkill';
import MyBookings from './pages/MyBookings';
import AddReview from './pages/AddReview';
import Messages from './pages/Messages';
import UserProfile from './pages/UserProfile';
import EditProfile from './pages/EditProfile';
import UserProfilePublic from './pages/UserProfilePublic';
import SkillList from './pages/SkillList';
import SkillMatches from './pages/SkillMatches';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Browse />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/skills" element={<SkillList />} />
            <Route path="/user/:id" element={<UserProfilePublic />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Member Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/matches" element={<SkillMatches />} />
              <Route path="/my-skills" element={<MySkills />} />
              <Route path="/add-skill" element={<AddSkill />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/add-review/:bookingId" element={<AddReview />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}