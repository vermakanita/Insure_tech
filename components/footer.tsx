"use client";

import { useState } from "react";
import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";
import GroupBrandsCarousel from "./group-brands-carousel";

const Footer = () => {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "insurance",
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section],
    );
  };

  const footerSections = {
    insurance: {
      title: "Insurance",
      items: [
        "General Insurance",
        "Life Insurance",
        "Term Insurance",
        "Investment",
        "Health Insurance",
        "Other Insurance",
      ],
    },
    calculators: {
      title: "Calculators",
      items: [
        "Investment Calculators",
        "Fitness Calculators",
        "Income Tax Calculator",
        "Term Insurance Calculator",
        "LIC Calculator",
        "Life Insurance Calculator",
        "Health Insurance Calculator",
        "Travel Insurance Calculator",
        "Car Insurance Calculator",
        "Bike Insurance Calculator",
      ],
    },
    resources: {
      title: "Resources",
      items: [
        "Articles",
        "Customer reviews",
        "Insurance companies",
        "Newsroom",
        "Awards",
        "PB Life",
      ],
    },
    company: {
      title: "Company",
      items: [
        "About Us",
        "Sitemap",
        "Careers",
        "Legal & Admin policies",
        "ISNP",
        "Contact us",
        "Verify your advisor",
        "Investor Relations",
      ],
    },
  };

  return (
    <footer className="bg-gray-900">
      {/* Group Brands Carousel */}
      <GroupBrandsCarousel />

      {/* Footer Content */}
      <div style={{ backgroundColor: "#2d2d2d" }} className="text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Main footer content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {Object.entries(footerSections).map(([key, section]) => (
              <div key={key}>
                <button
                  onClick={() => toggleSection(key)}
                  className="lg:pointer-events-none lg:cursor-default w-full lg:w-auto flex items-center justify-between mb-4"
                >
                  <h3 className="text-lg font-bold text-white">
                    {section.title}
                  </h3>
                  <svg
                    className={`w-5 h-5 lg:hidden transition-transform ${expandedSections.includes(key) ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </button>
                <ul
                  className={`space-y-2 overflow-hidden transition-all ${expandedSections.includes(key) ? "block" : "hidden lg:block"}`}
                >
                  {section.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-blue-600 transition-colors text-sm"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-700 pt-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold mb-4 text-white">Payment Methods</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "American Express",
                    "Visa",
                    "Paytm",
                    "RuPay",
                    "Net Banking",
                    "MasterCard",
                  ].map((method) => (
                    <div
                      key={method}
                      className="px-3 py-2 rounded text-xs font-semibold hover:shadow-md hover:bg-gray-100 transition-all text-gray-900"
                      style={{ backgroundColor: "white" }}
                    >
                      {method}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-white">Secured With</h4>
                <div
                  className="px-4 py-2 rounded inline-block font-semibold text-sm hover:shadow-md transition-all text-gray-900"
                  style={{ backgroundColor: "white" }}
                >
                  PCI DSS
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-white">Follow us on</h4>
                <div className="flex gap-4">
                  <Facebook className="w-6 h-6 cursor-pointer hover:text-blue-600 hover:scale-110 transition-all duration-200" />
                  <Twitter className="w-6 h-6 cursor-pointer hover:text-blue-600 hover:scale-110 transition-all duration-200" />
                  <Linkedin className="w-6 h-6 cursor-pointer hover:text-blue-600 hover:scale-110 transition-all duration-200" />
                  <Youtube className="w-6 h-6 cursor-pointer hover:text-blue-600 hover:scale-110 transition-all duration-200" />
                </div>
              </div>
            </div>
          </div>

          {/* Legal information */}
          <div className="border-t border-gray-700 pt-6 text-xs text-gray-400 space-y-2">
            <p>
              InsureTech Insurance Brokers Private Limited CIN:
              U74999HR2014PTC053454 Registered Office - Plot No.119, Sector -
              44, Gurugram - 122001, Haryana Tel no. : 0124-4218302 Email ID:
              care@insuretech.com
            </p>
            <p>
              InsureTech is registered as a Composite Broker | Registration No.
              742, Registration Code No. IRDA/DB-797/19, Valid till 09/06/2027,
              License category: Composite Broker
            </p>
            <p className="pt-2 border-t border-gray-700 mt-2">
              Visitors are hereby informed that their information submitted on
              the website may be shared with insurers. Product information is
              authentic and solely based on the information received from the
              insurers.
            </p>
            <p className="font-semibold text-gray-300">
              BEWARE OF SPURIOUS PHONE CALLS AND FICTITIOUS / FRAUDULENT OFFERS
            </p>
            <p>
              IRDAI or its officials do not involve in activities like selling
              insurance policies, announcing bonus or investment of premiums.
              Public receiving such phone calls are requested to lodge a police
              complaint.
            </p>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6 mt-6 text-center text-xs text-gray-500">
            <p>© Copyright 2008-2026 insuretech.com. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
