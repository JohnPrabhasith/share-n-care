import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Apple, UserCircle, BarChart2, List, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from './AuthModal';
import { signOut } from '../lib/auth';
import toast from 'react-hot-toast';

function Navbar() {
  const { user, refreshUser } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error(error.message);
      return;
    }
    await refreshUser();
    toast.success('Signed out successfully');
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Apple className="h-8 w-8" />
            <span className="text-xl font-bold">Share-N-Care</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/listings" className="flex items-center space-x-1 hover:text-green-200">
              <List className="h-5 w-5" />
              <span>Listings</span>
            </Link>
            {user && (
              <Link to="/dashboard" className="flex items-center space-x-1 hover:text-green-200">
                <BarChart2 className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
            )}
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center space-x-1 hover:text-green-200">
                  <UserCircle className="h-5 w-5" />
                  <span>Profile</span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-1 hover:text-green-200"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center space-x-1 hover:text-green-200"
              >
                <UserCircle className="h-5 w-5" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={refreshUser}
      />
    </nav>
  );
}

export default Navbar;