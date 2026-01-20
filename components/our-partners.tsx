"use client"

const OurPartners = () => {
  const partners = [
    "Aditya Birla Capital",
    "Aditya Birla Life",
    "Ageas Federal",
    "Aviva",
    "Axis",
    "Bajaj Life",
    "General Bajaj",
    "Bandhan Life",
    "Bharti AXA",
    "Canara HSBC",
    "Care Health",
    "Chola MS",
    "Digit",
    "Digit Life",
    "ECGC",
    "Edelweiss Life",
    "Future Generali",
    "Future Generali Life",
    "Galaxy Health",
    "HDFC Ergo",
    "HDFC Life",
    "ICICI Prudential",
    "IFFCO-Tokio",
    "IndiaFirst Life",
    "Kotak Life",
    "Liberty",
    "LIC",
    "Magma",
    "Manipal Cigna",
    "Mazaal",
    "Niva Bupa",
    "Oriental",
    "PNB MetLife",
    "Pramerica",
    "Raheja QBE",
    "Reliance",
    "Royal Sundaram",
    "SBI General",
    "SBI Life",
    "Shriram Life",
    "Shriram General",
    "Star Health",
    "Tata AIA",
    "Tata AIA Life",
    "The New India",
    "United India",
    "Universal Sompo",
    "Zuno",
    "Zurich Kotak",
  ]

  return (
    <section className="bg-blue-100 py-16 md:py-24" >
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Our Partners</h2>
          <p className="text-lg text-gray-600">Leading insurers for your financial freedom</p>
        </div>

        {/* Partners grid - placeholder logos with company names */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 flex items-center justify-center min-h-28 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-3"></div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 text-balance">{partner}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Note about real logos */}
        <p className="text-center text-sm text-gray-500 mt-8">
          *Partner logos would display here. Connect with your brand assets to replace placeholders.
        </p>
      </div>
    </section>
  )
}

export default OurPartners
