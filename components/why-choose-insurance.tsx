'use client';

import { Mail, Phone, Send } from 'lucide-react';

const WhyChooseInsuranceSection = () => {
  const reasons = [
    { icon: '⚡', title: 'Fast & easy process', description: 'There are many variations' },
    { icon: '📋', title: 'Fast & easy process', description: 'There are many variations' },
    { icon: '🔒', title: 'Control over policy', description: 'There are many variations' },
    { icon: '💰', title: 'Save your money', description: 'There are many variations' },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8v bg-white ">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs sm:text-sm font-bold">WHY CHOOSE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6 color-fade">
              Few reasons for people choosing insurance
            </h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
              Nullam eu nibh vitae est tempor molestie id sed ex. Quisque dignissim maximus ipsum, sed rutrum metus tincidunt et.
            </p>

            {/* Reason Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {reasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 sm:p-6 hover:bg-opacity-20 transition-all duration-300 border border-white border-opacity-10 card-lift group cursor-pointer"
                >
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-3 icon-scale">{reason.icon}</div>
                  <h3 className="text-white font-semibold mb-2 text-sm sm:text-base color-fade">{reason.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-xl">
              <img
                src="image1.png"
                alt="People choosing insurance"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseInsuranceSection;
