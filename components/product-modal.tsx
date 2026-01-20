"use client"

import { X } from "lucide-react"
import { useState } from "react"

const ProductModal = ({ isOpen, onClose }) => {
  const [activeCategory, setActiveCategory] = useState("health")

  const products = {
    health: {
      title: "Health Insurance",
      items: ["Health", "OPD", "1 Cr health Cover", "Arogya Sanjeeva", "Family Health Insurance", "Cancer Insurance"],
    },
    other: {
      title: "Other Plans",
      items: ["Car Insurance", "Brand New Car", "2 Wheeler Insurance", "Travel Insurance", "Home Insurance"],
    },
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Financial Calculators</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-8">
            {/* Health Insurance Section */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Health Insurance</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.health.items.map((item) => (
                  <button
                    key={item}
                    className="p-4 border border-gray-200 rounded-lg text-center hover:border-blue-600 hover:bg-blue-50 transition-all duration-200"
                  >
                    <span className="text-sm font-medium text-gray-900">{item}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Other Plans Section */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Other Plans</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.other.items.map((item) => (
                  <button
                    key={item}
                    className="p-4 border border-gray-200 rounded-lg text-center hover:border-blue-600 hover:bg-blue-50 transition-all duration-200"
                  >
                    <span className="text-sm font-medium text-gray-900">{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
