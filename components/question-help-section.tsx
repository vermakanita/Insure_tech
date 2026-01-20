'use client';

import { Mail, Phone, MessageCircle } from 'lucide-react';
import Image from 'next/image';

const QuestionHelpSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-lg animate-slide-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-2 color-fade" style={{ color: '#2d2d2d' }}>
              Have a question?
            </h2>
            <p className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 color-fade" style={{ color: '#2d2d2d' }}>
              Here to help.
            </p>
            <div className="h-1 w-16 bg-blue-600 mb-6"></div>

            <p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 color-fade" style={{ color: '#666666' }}>
              Our friendly customer support team is your extended family. Speak your heart out. They listen with undivided attention to resolve your concerns. Give us a call, request a callback or drop us an email, we're here to help.
            </p>

            {/* Contact Cards */}
            <div className="space-y-3 sm:space-y-4">
              <div className="border border-gray-300 rounded-lg p-4 sm:p-6 hover:shadow-lg hover:border-blue-600 card-lift border-highlight group transition-all duration-300 cursor-pointer">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Mail className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0 icon-scale" style={{ color: '#0066cc' }} />
                  <div>
                    <p className="font-semibold mb-1 text-xs sm:text-sm color-fade" style={{ color: '#666666' }}>
                      General Enquiries
                    </p>
                    <p className="text-sm sm:text-lg font-bold color-fade" style={{ color: '#2d2d2d' }}>
                      care@policybazaar.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-300 rounded-lg p-4 sm:p-6 hover:shadow-lg hover:border-blue-600 card-lift border-highlight group transition-all duration-300 cursor-pointer">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Phone className="w-5 sm:w-6 h-5 sm:h-6 flex-shrink-0 icon-scale" style={{ color: '#0066cc' }} />
                  <div>
                    <p className="font-semibold mb-1 text-xs sm:text-sm color-fade" style={{ color: '#666666' }}>
                      Customer Sales Enquiries
                    </p>
                    <p className="text-sm sm:text-lg font-bold color-fade" style={{ color: '#2d2d2d' }}>
                      1800 - 208 - 8787
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center lg:justify-end animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full max-w-sm h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-center">
                <p className="text-5xl sm:text-6xl mb-3 sm:mb-4 hover:scale-110 transition-transform duration-300">👥</p>
                <p className="text-2xl sm:text-4xl font-bold color-fade" style={{ color: '#2d2d2d' }}>
                  Support Team
                </p>
                <p className="text-base sm:text-lg mt-2 color-fade" style={{ color: '#666666' }}>
                  Ready to assist you
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuestionHelpSection;
