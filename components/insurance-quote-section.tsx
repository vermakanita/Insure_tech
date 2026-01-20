'use client';

import { useState } from 'react';

const InsuranceQuoteSection = () => {
  const [selectedType, setSelectedType] = useState('house');

  const types = [
    // { id: 'house', label: 'House', icon: '🏠' },
    { id: 'car', label: 'Car', icon: '🚗' },
    { id: 'health', label: 'Health', icon: '❤️' },
    // { id: 'study', label: 'MOtor', icon: '📚' },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Image */}
          <div className="order-2 md:order-1 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <img
              src="image2.png"
              alt="Happy family"
              className="rounded-lg sm:rounded-2xl shadow-lg w-full h-64 sm:h-80 lg:h-96 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right Form */}
          <div className="order-1 md:order-2 animate-slide-up">
            <div className="bg-white rounded-lg overflow-hidden shadow-xl card-lift">
              <div  className="p-6 sm:p-8 bg-blue-100">
                <button className="bg-white text-xs font-bold px-3 py-1 rounded mb-4 hover:bg-gray-100 transition-colors text-gray-600">
                  GET A FREE QUOTE
                </button>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-600 mb-4 color-fade">
                  Get an insurance quote to get started!
                </h2>
              </div>

              <div className="p-6 sm:p-8">
                {/* Type Selection */}
                <div className="flex gap-2 sm:gap-3 mb-6 flex-wrap">
                  {types.map((type, idx) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`px-3 sm:px-4 py-2 rounded font-bold text-xs sm:text-sm transition-all duration-300 color-fade ${
                        selectedType === type.id
                          ? 'text-gray-600 text-black shadow-lg scale-105'
                          : 'bg-gray-100 text-black hover:bg-blue-100 hover:shadow-md'
                      }`}
                    >
                      {type.icon} {type.label}
                    </button>
                  ))}
                </div>

                {/* Form Fields */}
                <div className="space-y-3 sm:space-y-4 mb-6">
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all text-sm sm:text-base"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all text-sm sm:text-base"
                  />
                  <select className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all text-sm sm:text-base color-fade">
                    <option>Select type of insurance</option>
                    <option>Home Insurance</option>
                    <option>Car Insurance</option>
                    <option>Health Insurance</option>
                    <option>Life Insurance</option>
                  </select>
                </div>

                {/* Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs sm:text-sm font-semibold color-fade">Limits of Balance:</label>
                    <span className="text-blue-500 font-bold text-xs sm:text-base">$90000</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    defaultValue="90000"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer transition-all"
                    style={{
                      background: `linear-gradient(to right, #0066cc 0%, #0066cc ${(90000/100000)*100}%, #e5e7eb ${(90000/100000)*100}%, #e5e7eb 100%)`
                    }}
                  />
                </div>

                {/* Submit Button */}
                <button className="w-full bg-blue-100 hover:bg-blue-200 text-gray-600 font-bold py-2 sm:py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 text-sm sm:text-base arrow-slide">
                  Get a Quote Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceQuoteSection;
