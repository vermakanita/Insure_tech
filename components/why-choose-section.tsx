'use client';

const WhyChooseSection = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blue-100">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold mb-2  text-black">
              🛡️ Why Choose Us
            </p>
            <h2 className="text-4xl font-bold mb-4 text-black">
              Why You should Choose Our Insurance Policy's
            </h2>
            <p className="text-lg mb-8 leading-relaxed text-gray-600">
              There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
            </p>

            {/* Feature Item */}
            <div className="mb-8 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md" style={{ backgroundColor: 'rgba(102, 153, 255, 0.2)' }}>
                  <span className="text-2xl">💰</span>
                </div>
              </div>
              <div>
                <p className="font-bold text-gray-600 mb-1">Save Your Money</p>
                <p className="text-gray-600 text-sm">There are many variations of passages of Lorem</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8">
              <button
                className="px-6 py-3 rounded-lg font-semibold text-gray-900 transition-all hover:shadow-lg transform hover:-translate-y-1"
                style={{ backgroundColor: 'white' }}
              >
                Discover More
              </button>
              <div>
                <p className="text-4xl font-bold text-gray-600">30K</p>
                <p className="text-gray-400 text-sm">Satisfied Customers</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md h-96 bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black opacity-20"></div>
              <div className="text-center z-10">
                <p className="text-6xl mb-4">👨‍👩‍👧‍👦</p>
                <p className="text-2xl font-bold text-white">Happy Families</p>
                <p className="text-gray-300 mt-2">Protected & Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
