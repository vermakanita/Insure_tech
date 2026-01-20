"use client"

const InsuranceProducts = () => {
  const products = [
    
    {
      id: 2,
      name: "Health Insurance",
      icon: "❤️",
      badge: "Upto 25% Discount",
      color: "bg-red-50",
      badgeColor: "bg-red-200",
    },
    
    {
      id: 4,
      name: "Car Insurance",
      icon: "🚗",
      badge: "Lowest Price Guarantee",
      color: "bg-blue-50",
      badgeColor: "bg-blue-200",
    },
    {
      id: 5,
      name: "2 Wheeler Insurance",
      icon: "🏍️",
      badge: "Upto 85% Discount",
      color: "bg-green-50",
      badgeColor: "bg-green-200",
    },
    {
      id: 6,
      name: "Family Health Insurance",
      icon: "👨‍👩‍👧‍👦",
      badge: "Upto 25% Discount",
      color: "bg-pink-50",
      badgeColor: "bg-pink-200",
    },
     
  ]

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center color-fade">
          Let's find you the Best Insurance
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`${product.color} rounded-lg p-4 sm:p-6 cursor-pointer card-lift border-highlight group animate-slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <div className="text-3xl sm:text-4xl mb-2 icon-scale transition-transform duration-300">{product.icon}</div>
                <span
                  className={`${product.badgeColor} text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded-full inline-block text-gray-700 color-fade`}
                >
                  {product.badge}
                </span>
              </div>
              <h3 className="font-semibold text-sm sm:text-base text-gray-900 color-fade">{product.name}</h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <button className="border-2 border-blue-600 text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 hover:shadow-lg text-sm sm:text-base">
            View all products
          </button>
        </div>
      </div>
    </section>
  )
}

export default InsuranceProducts
