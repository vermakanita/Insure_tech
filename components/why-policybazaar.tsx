"use client";

const WhyInsureTech = () => {
  const reasons = [
    {
      icon: "😊",
      title: "Over 9 million",
      description:
        "customers trust us & have bought their insurance on InsureTech",
    },
    {
      icon: "🔍",
      title: "51 insurers",
      description:
        "partnered with us so that you can compare easily & transparently",
    },
    {
      icon: "💰",
      title: "Great Price",
      description: "for all kinds of insurance plans available online",
    },
    {
      icon: "🤝",
      title: "Claims",
      description:
        "support built in with every policy for help, when you need it the most",
    },
  ];

  return (
    <section className="bg-gray-50 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          What makes <span className="text-blue-600">InsureTech</span> one of
        </h2>
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12">
          India's favourite places to buy insurance?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border-l-4 border-blue-600 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="text-xl font-bold text-blue-600 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyInsureTech;
