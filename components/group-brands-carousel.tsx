'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const GroupBrandsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(6);

  const brands = [
    { name: 'FixCars', logo: '=IXcars' },
    { name: 'MoneyGuide', logo: '🟣 moneyGUIDE' },
    { name: 'PolicyBazaar', logo: '🔵 pb' },
    { name: 'PolicyBazaar', logo: '🔵 policybazaar' },
    { name: 'PaisaBazaar', logo: '🔵 paisabazaar' },
    { name: 'PB Partners', logo: '🔵 pbpartners' },
    { name: 'PolicyBazaar Business', logo: 'policybazaar Business' },
    { name: 'Pawbits', logo: 'pa' },
    { name: 'DocPrime', logo: '📋 doc:prime' },
    { name: 'Izaar', logo: '🔵 izaar' },
    { name: 'Moneygenie', logo: '💰 moneygenie' },
    { name: 'HealthCare', logo: '⚕️ healthcade' },
  ];

  // Responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(2);
      else if (window.innerWidth < 1024) setItemsPerView(3);
      else if (window.innerWidth < 1280) setItemsPerView(4);
      else setItemsPerView(6);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, brands.length - itemsPerView) : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev >= brands.length - itemsPerView ? 0 : prev + 1
    );
  };

  const visibleBrands = brands.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 style={{ color: '#2d2d2d' }} className="text-3xl font-bold mb-8">Group Brands</h2>

        <div className="relative">
          <div className="flex items-center gap-4">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="flex-shrink-0 p-2 rounded-lg border transition-colors hover:bg-gray-50"
              style={{ borderColor: '#e8eef5' }}
              aria-label="Previous brands"
            >
              <ChevronLeft className="w-5 h-5" style={{ color: '#0066cc' }} />
            </button>

            {/* Carousel Container */}
            <div className="flex-1 overflow-hidden">
              <div className="flex gap-4 transition-transform duration-300">
                {visibleBrands.map((brand, index) => (
                  <div
                    key={`${brand.name}-${index}`}
                    className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6"
                  >
                    <div 
                      className="h-24 flex items-center justify-center bg-white rounded-lg hover:shadow-md transition-all duration-300"
                      style={{ border: '1px solid #e8eef5' }}
                    >
                      <div className="text-center px-4">
                        <p className="text-sm font-semibold truncate" style={{ color: '#2d2d2d' }}>
                          {brand.logo}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="flex-shrink-0 p-2 rounded-lg border transition-colors hover:bg-gray-50"
              style={{ borderColor: '#e8eef5' }}
              aria-label="Next brands"
            >
              <ChevronRight className="w-5 h-5" style={{ color: '#0066cc' }} />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: Math.ceil(brands.length / itemsPerView) }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx * itemsPerView)}
                className="rounded-full transition-all"
                style={{
                  height: '8px',
                  width: idx === Math.floor(currentIndex / itemsPerView) ? '24px' : '8px',
                  backgroundColor: idx === Math.floor(currentIndex / itemsPerView) ? '#0066cc' : '#e8eef5',
                }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GroupBrandsCarousel;
