"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import ProductModal from "./product-modal"

const PopularCalculators = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const calculators = [
    {
      title: "Investment calculators",
      color: "bg-pink-50",
      borderColor: "border-t-4 border-pink-300",
      items: ["SIP Calculator", "Income Tax Calculator", "ULIP Calculator", "NPS Calculator"],
      link: "/calculators/financial-tools-calculators/",
    },
    {
      title: "Health & Wellness calculators",
      color: "bg-green-50",
      borderColor: "border-t-4 border-green-300",
      items: ["BMI Calculator", "Ideal Weight Calculator", "Calorie Calculator", "Body Fat Calculator"],
      link: "/health-wellness/fitness-calculators/",
    },
    {
      title: "Term Insurance calculators",
      color: "bg-blue-50",
      borderColor: "border-t-4 border-blue-300",
      items: [
        "Life Insurance Calculator",
        "Term Insurance Calculator",
        "Human Life Value Calculator",
        "NRI Term Insurance Calculator",
      ],
      link: "/calculators/term-insurance/",
    },
  ]

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % calculators.length)
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + calculators.length) % calculators.length)

  return (
    <>
      <section className="bg-gray-50 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Popular calculators
          </h2>
          <p className="text-gray-600 mb-12 max-w-3xl">
            Discover our user-friendly calculators tailored to help you make informed
            financial decisions.
          </p>

          {/* ================= DESKTOP (3 cards together) ================= */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {calculators.map((calc, index) => (
              <div
                key={index}
                className={`${calc.color} ${calc.borderColor} rounded-lg p-6 hover:shadow-lg transition`}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {calc.title}
                </h3>
                <div className="space-y-3">
                  {calc.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between text-gray-800 hover:text-blue-600 transition cursor-pointer"
                    >
                      <span className="text-sm">{item}</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ================= MOBILE / TABLET SLIDER ================= */}
          <div className="relative lg:hidden">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {calculators.map((calc, index) => (
                  <div key={index} className="min-w-full px-2">
                    <div
                      className={`${calc.color} ${calc.borderColor} rounded-lg p-6 hover:shadow-lg transition`}
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-6">
                        {calc.title}
                      </h3>
                      <div className="space-y-3">
                        {calc.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center justify-between text-gray-800 hover:text-blue-600 transition"
                          >
                            <span className="text-sm">{item}</span>
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
            >
              <ChevronLeft className="w-6 h-6 text-blue-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
            >
              <ChevronRight className="w-6 h-6 text-blue-600" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {calculators.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentSlide ? "bg-blue-600 w-8" : "bg-gray-300 w-3"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/health-wellness/fitness-calculators/"
              className="border-2 border-blue-600 text-blue-600 px-8 py-2 rounded-full font-semibold hover:bg-blue-50 text-center"
            >
              View all health calculators ›
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="border-2 border-blue-600 text-blue-600 px-8 py-2 rounded-full font-semibold hover:bg-blue-50"
            >
              View all financial calculators ›
            </button>
          </div>
        </div>
      </section>

      <ProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

export default PopularCalculators
