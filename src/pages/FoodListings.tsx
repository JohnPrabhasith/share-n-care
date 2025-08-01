import React, { useState } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from '../components/AuthModal';
import toast from 'react-hot-toast';

function FoodListings() {
  const { user, refreshUser } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleRequest = async (itemId: number) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    // Here you would implement the actual request logic
    toast.success('Request sent successfully!');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold">Food Listings</h1>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search listings..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="h-5 w-5" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="h-48 bg-gray-100"></div>
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">Fresh Vegetables</h3>
                  <p className="text-gray-600">Quantity: 25kg</p>
                </div>
                <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  Available
                </span>
              </div>
              <div className="mt-4 flex items-center text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">2.5 miles away</span>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-500">Expires in 8 hours</span>
                <button
                  onClick={() => handleRequest(item)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Request
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={refreshUser}
      />
    </div>
  );
}

export default FoodListings;