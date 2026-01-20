"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [{ image: "/bro.png" }, { image: "/co.png" },];

  const products = [
    {
      id: 1,
      name: "Health Insurance",
      icon: "❤️",
      badge: "Upto 25% Discount",
      color: "bg-red-50",
      badgeColor: "bg-red-200",
    },
    {
      id: 2,
      name: "Car Insurance",
      icon: "🚗",
      badge: "Lowest Price Guarantee",
      color: "bg-blue-50",
      badgeColor: "bg-blue-200",
    },
    {
      id: 3,
      name: "2 Wheeler Insurance",
      icon: "🏍️",
      badge: "Upto 85% Discount",
      color: "bg-green-50",
      badgeColor: "bg-green-200",
    },
    {
      id: 4,
      name: "Family Health Insurance",
      icon: "👨‍👩‍👧‍👦",
      badge: "Upto 25% Discount",
      color: "bg-pink-50",
      badgeColor: "bg-pink-200",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="bg-white pt-10 pb-14">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== HERO TOP ===== */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left content */}
          <div className="animate-slide-up">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Let's find you the <br />
              <span className="text-blue-600">Best Insurance</span>
            </h1>

            <div className="mt-6 space-y-3 text-gray-700">
              <div className="flex items-center gap-3">
                <span className="text-blue-600">✔</span>
                <span>
                  <b className="text-blue-600">51 insurers</b> offering lowest
                  prices
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-orange-500">●</span>
                  <span className="text-orange-600 font-semibold">
                    Quick, easy & hassle-free
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right carousel */}
          <div className="relative animate-slide-up">
            <div className="relative animate-slide-up max-w-lg mx-auto">
              <div className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-blue-600 to-blue-800">
                <div className="relative h-44 sm:h-52 lg:h-56 flex items-center justify-center">
                  {slides.map((slide, index) => (
                    <img
                      key={index}
                      src={slide.image}
                      alt="Insurance banner"
                      className={`absolute transition-opacity duration-1000 ease-in-out
            ${index === currentSlide ? "opacity-100" : "opacity-0"}
            w-full h-full object-contain
          `}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  setCurrentSlide(
                    (prev) => (prev - 1 + slides.length) % slides.length,
                  )
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:scale-110 transition"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={() =>
                  setCurrentSlide((prev) => (prev + 1) % slides.length)
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:scale-110 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* ===== INSURANCE PRODUCTS (INSIDE HERO) ===== */}
        <div className="mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`${product.color} rounded-xl p-4 cursor-pointer border border-transparent hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{product.icon}</div>
                <span
                  className={`${product.badgeColor} text-xs px-2 py-1 rounded-full font-semibold text-gray-700`}
                >
                  {product.badge}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900">
                  {product.name}
                </h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="border-2 border-blue-400 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition">
              View all products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
