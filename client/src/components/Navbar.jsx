import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowLeftRight, User, LogOut, Search } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-indigo-600 font-bold text-xl tracking-tight">
          <ArrowLeftRight className="w-6 h-6" />
          <span>SkillExchange</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/discover" className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 text-sm font-medium">
            <Search className="w-4 h-4" />
            Discover
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/requests" className="text-gray-600 hover:text-indigo-600 text-sm font-medium">
                My Exchanges
              </Link>
              <Link to="/profile" className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 text-sm font-medium bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
                <User className="w-4 h-4" />
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="text-gray-400 hover:text-red-600 p-1.5 rounded-md transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-gray-700 hover:text-indigo-600 text-sm font-medium px-3 py-2">
                Login
              </Link>
              <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                Get Started
              </Link>
              <Link to="/matches" className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 text-sm font-medium">
  <Sparkles className="w-4 h-4" />
  Matches
</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}