"use client";

import { CheckCircle } from "lucide-react";

const AboutUsSection = () => {
  const features = [
    {
      icon: "⚡",
      title: "Fast & Easy Process",
      description: "There are many variations of passages of Lorem",
    },
    {
      icon: "🎯",
      title: "Control Over Policy",
      description: "There are many variations of passages of Lorem",
    },
  ];

  const points = [
    "Many variations of passages of lorem ipsum",
    "Duis aute irure dolor in reprehenderit",
    "Expert many variations teacher",
  ];

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Images Stack */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md h-96 flex items-center justify-center">
              <div className="absolute top-0 left-0 w-48 h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-lg flex items-center justify-center transform -rotate-6">
                <div className="text-center">
                  <p className="text-3xl mb-2">👨‍💼</p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#2d2d2d" }}
                  >
                    Professional Team
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-48 h-40 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl shadow-lg flex items-center justify-center transform rotate-6">
                <div className="text-center">
                  <p className="text-3xl mb-2">🤝</p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#2d2d2d" }}
                  >
                    Working Together
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl shadow-lg font-bold text-2xl">
                40+
                <p className="text-sm font-semibold">Years Of Experience</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p
              className="text-sm font-semibold mb-2"
              style={{ color: "#0066cc" }}
            >
              ℹ️ About Us
            </p>
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "#2d2d2d" }}
            >
              We're Providing Best Insurance Plans with InsureTech
            </h2>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: "#666666" }}
            >
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don't
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border transition-all duration-300 hover:shadow-md"
                  style={{ borderColor: "#e8eef5" }}
                >
                  <p className="text-3xl mb-2">{feature.icon}</p>
                  <p className="font-bold mb-2" style={{ color: "#2d2d2d" }}>
                    {feature.title}
                  </p>
                  <p style={{ color: "#666666" }} className="text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Checkpoints */}
            <div className="space-y-3 mb-8">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "#0066cc" }}
                  />
                  <p style={{ color: "#2d2d2d" }} className="font-medium">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Button */}
            <button
              className="px-8 py-3 rounded-lg font-semibold text-white transition-all hover:shadow-lg transform hover:-translate-y-1"
              style={{ backgroundColor: "#2d2d2d" }}
            >
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
