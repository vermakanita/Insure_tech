"use client"

const AlsoBuySection = () => {
  const products = [
    // { title: "LIC Plans", category: "Investment", color: "text-purple-600" },
    { title: "Return of Premium", category: "Motor Insurance ", color: "text-purple-600" },
    { title: "Life Insurance for Motors", category: "Motor Insurance", color: "text-purple-600" },
    { title: "Day 1 Coverage", category: "Health Insurance", color: "text-red-500" },
    { title: "1 Cr Health Insurance", category: "Health Insurance", color: "text-red-500" },
    { title: "Personal Accident", category: "Health Insurance", color: "text-red-500" },
    { title: "Commercial Vehicles", category: "Motor Insurance", color: "text-cyan-500" },
    // { title: "Marine Insurance", category: "Business Insurance", color: "text-cyan-500" },
    // { title: "Professional Indemnity for Doctors", category: "Business Insurance", color: "text-cyan-500" },
    // { title: "Directors & Officers Liability", category: "Business Insurance", color: "text-cyan-500" },
    // { title: "Workmen Compensation", category: "Business Insurance", color: "text-cyan-500" },
    // { title: "Pet Insurance", category: "Others", color: "text-gray-700" },
    // { title: "Personal Cyber Insurance", category: "Others", color: "text-gray-700" },
  ]

  return (
    <section className=" py-8 lg:py-12 bg-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-sm font-bold text-blue-600 mb-6">ALSO BUY</h3>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-lg hover:border-blue-600 transition-all duration-200 cursor-pointer group"
            >
              <p className={`text-xs font-semibold ${product.color} mb-2`}>• {product.category}</p>
              <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {product.title}
              </p>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="flex justify-center">
          <button className="border-2 border-blue-400 text-blue-600 px-8 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors">
            View all products
          </button>
        </div>
      </div>
    </section>
  )
}

export default AlsoBuySection
