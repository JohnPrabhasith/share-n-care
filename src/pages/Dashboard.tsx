import React from 'react';
import { BarChart, Package, Clock } from 'lucide-react';

function Dashboard() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center space-x-3">
            <Package className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-gray-600">Active Listings</p>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center space-x-3">
            <Clock className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-gray-600">Pending Requests</p>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center space-x-3">
            <BarChart className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-gray-600">Total Donations</p>
              <p className="text-2xl font-bold">47</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="border-b border-gray-100 pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">Fresh Produce Donation</h3>
                  <p className="text-sm text-gray-600">Local Grocery Store</p>
                </div>
                <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  Available
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Posted 2 hours ago • Expires in 12 hours
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;