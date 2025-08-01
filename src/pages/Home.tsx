import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Users, TreeDeciduous } from 'lucide-react';

function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 px-4 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Reducing Food Waste,<br />Fighting Hunger Together
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Connect with local organizations to share surplus food and make a difference in your community.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/listings"
            className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors flex items-center"
          >
            Browse Listings <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <Utensils className="w-12 h-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-2xl font-bold mb-2">1,234 kg</h3>
          <p className="text-gray-600">Food Saved</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <Users className="w-12 h-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-2xl font-bold mb-2">5,678</h3>
          <p className="text-gray-600">Meals Provided</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <TreeDeciduous className="w-12 h-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-2xl font-bold mb-2">2,345 kg</h3>
          <p className="text-gray-600">CO₂ Emissions Saved</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-xl p-8 shadow-md">
        <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">List Surplus Food</h3>
            <p className="text-gray-600">Easily list your surplus food items with details about quantity and pickup time.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Connect</h3>
            <p className="text-gray-600">Get matched with local organizations or donors in your area.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Make an Impact</h3>
            <p className="text-gray-600">Track your contribution to reducing food waste and helping the community.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home