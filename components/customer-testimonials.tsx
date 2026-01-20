"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CustomerTestimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Neha Jain",
      text: "You are doing a great job. Proud to be a customer of InsureTech.",
    },
    {
      id: 2,
      name: "Urvashi Solanki",
      text: "I did not even need help from an agent! This is very good!",
    },
    {
      id: 3,
      name: "Sonia Khanna",
      text: "Got good deal without agent calling or speaking to anyone!!",
    },
    {
      id: 4,
      name: "Rajesh Kumar",
      text: "Best platform to compare insurance policies. Very transparent and reliable.",
    },
    {
      id: 5,
      name: "Priya Singh",
      text: "Excellent customer service and quick claim settlement. Highly satisfied!",
    },
    {
      id: 6,
      name: "Amit Patel",
      text: "Simple process, great prices, and excellent support team. Highly recommended!",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
    setAutoPlay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setAutoPlay(false);
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            What Our Customers
            <br />
            Are Saying
          </h2>
          <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
        </div>

        <div className="relative">
          {/* Decorative wave background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              className="absolute top-0 left-1/4 w-96 h-96 opacity-20"
              viewBox="0 0 200 200"
            >
              <path
                d="M100,50 Q150,50 150,100 T100,150 T50,100 T100,50"
                fill="#E0E7FF"
              />
            </svg>
            <svg
              className="absolute top-20 right-1/4 w-72 h-72 opacity-20"
              viewBox="0 0 200 200"
            >
              <path
                d="M100,50 Q150,50 150,100 T100,150 T50,100 T100,50"
                fill="#E0E7FF"
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[0, 1, 2].map((index) => {
              const testimonialIndex =
                (currentSlide + index) % testimonials.length;
              const testimonial = testimonials[testimonialIndex];

              return (
                <div
                  key={testimonial.id}
                  className="bg-white border border-gray-200 rounded-lg p-8 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-out cursor-pointer"
                >
                  <div className="mb-4">
                    <svg
                      className="w-8 h-8 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5-1.003 0-2 .25-2 2s2 4 2 4c0 1-1 2-2 2s-4.228-1-6.5-1C1.257 3 1 4 1 5v6c0 1 0 7 1 8 1 2 6 8 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Navigation controls */}
          <div className="flex justify-end items-center gap-4">
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? "bg-blue-600 w-8" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={prevSlide}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6 text-blue-600" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonials;
