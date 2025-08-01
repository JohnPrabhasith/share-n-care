import React from 'react';
import { Leaf, Apple, Truck } from 'lucide-react';

function Impact() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Your Impact</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          See how your contributions are making a difference in reducing food waste and helping the community.
        </p>
      </div>

      {/* Impact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <Apple className="h-12 w-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-3xl font-bold mb-2">2,450 kg</h3>
          <p className="text-gray-600">Food Saved</p>
          <div className="mt-4">
            <div className="h-2 bg-gray-100 rounded-full">
              <div className="h-2 bg-green-600 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">75% of yearly goal</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <Truck className="h-12 w-12 mx-auto mb-4 text-blue-600" />
          <h3 className="text-3xl font-bold mb-2">156</h3>
          <p className="text-gray-600">Deliveries Made</p>
          <div className="mt-4">
            <div className="h-2 bg-gray-100 rounded-full">
              <div className="h-2 bg-blue-600 rounded-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">60% of yearly goal</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <Leaf className="h-12 w-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-3xl font-bold mb-2">4,890 kg</h3>
          <p className="text-gray-600">CO₂ Emissions Saved</p>
          <div className="mt-4">
            <div className="h-2 bg-gray-100 rounded-full">
              <div className="h-2 bg-green-600 rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">85% of yearly goal</p>
          </div>
        </div>
      </div>

      {/* Monthly Progress */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6">Monthly Progress</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-1">
              <div 
                className="bg-green-600 hover:bg-green-700 transition-colors rounded-t-sm"
                style={{ height: `${Math.random() * 100}%` }}
              ></div>
              <p className="text-xs text-gray-500 mt-2">{`M${i + 1}`}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Impact */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Impact</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Apple className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Donated to Local Shelter</p>
                  <p className="text-sm text-gray-500">50kg of fresh produce</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">2 days ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Impact;