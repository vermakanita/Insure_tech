"use client"

import { useState } from "react"
import { Menu, X, Phone, LogIn, MessageSquare, Headphones, Eye } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState(null)

  const insuranceMenuItems = {
    "Term Insurance": [
      "Life Insurance",
      "List of Term Insurance Plan",
      "Term Insurance for NRI",
      "What is Term Insurance",
      "1 Crore Term Insurance",
      "Term Insurance Calculator",
      "Dedicated Claim Assistance",
      "Term Insurance for Women",
      "Term Insurance for HNI",
      "Term Insurance Return of Premium",
    ],
    "Investment Plans": [
      "Investment Plans with High Returns",
      "Unit Linked Insurance Plans (ULIP)",
      "Investment Plans for NRIs",
      "Best SIP Plans",
      "Capital Guarantee Plans",
      "Child Plans",
      "Pension Plans",
      "Endowment Policy",
      "LIC",
    ],
    "Health Insurance": [
      "Book Free Home Visit",
      "Family Health Insurance",
      "Senior Citizen Health Insurance",
      "Health Insurance for Parents",
      "Maternity Insurance",
      "Network Hospitals",
      "Health Insurance Portability",
      "OPD Cover in Health Insurance",
      "Mediclaim Policy",
    ],
    "Car Insurance": [
      "Motor Insurance",
      "Bike Insurance",
      "Zero Dep Car Insurance",
      "Third Party Insurance",
      "Third Party Bike Insurance",
      "Car Insurance Calculator",
      "Bike Insurance Calculator",
      "Car Insurance Companies",
      "Pay As You Drive Insurance",
      "Commercial Vehicle Insurance",
      "Electric Car Insurance",
      "E-Bike Insurance",
      "IDV Calculator",
      "Comprehensive Insurance",
      "New Car Insurance",
    ],
  }

  const supportMenuItems = [
    { icon: "👤", label: "My account", subcategory: "Dashboard" },
    { icon: "📋", label: "Policies", subcategory: "Sign in to view all your policies" },
    { icon: "❓", label: "Get help", subcategory: "" },
    { icon: "🔔", label: "Manage communication preferences", subcategory: "" },
    { icon: "👤", label: "Verify your advisor", subcategory: "" },
  ]

  const talkToExpertOptions = [
    { icon: "💬", label: "Chat with us", phone: "" },
    { icon: "📱", label: "Connect on Whatsapp", phone: "" },
    { icon: "☎️", label: "Request a callback", phone: "" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              INSURE<span className="text-gray-900">TECH</span>
              
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div
              className="relative group"
              onMouseEnter={() => setHoveredMenu("products")}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <button className="text-gray-700 hover:text-gray-900 flex items-center py-2 transition-colors">
                Insurance Products
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {/* Dropdown menu */}
              {hoveredMenu === "products" && (
                <div className="absolute left-0 mt-0 w-screen max-w-6xl bg-white shadow-xl rounded-lg p-8 grid grid-cols-4 gap-8 animate-in fade-in slide-in-from-top-2 duration-200">
                  {Object.entries(insuranceMenuItems).map(([category, items]) => (
                    <div key={category}>
                      <h3 className="font-bold text-gray-900 mb-4 text-sm">{category}</h3>
                      <ul className="space-y-2">
                        {items.map((item) => (
                          <li key={item}>
                            <Link href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Renew Your Policy
            </Link>
            <Link href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Claim
            </Link>

            {/* Support Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setHoveredMenu("support")}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <button className="text-gray-700 hover:text-gray-900 flex items-center py-2 transition-colors">
                Support
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {hoveredMenu === "support" && (
                <div className="absolute left-0 mt-0 w-80 bg-white shadow-xl rounded-lg p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <h3 className="font-bold text-blue-600 text-sm mb-2">My account</h3>
                  </div>
                  {supportMenuItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href="#"
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors mb-2"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{item.label}</p>
                        {item.subcategory && (
                          <p className="text-xs text-gray-600">{item.subcategory}</p>
                        )}
                      </div>
                    </Link>
                  ))}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h4 className="font-bold text-blue-600 text-sm mb-3">Contact us</h4>
                    <div className="flex gap-4">
                      <a href="#" className="flex flex-col items-center gap-2 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="text-2xl">💬</span>
                        <span className="text-xs text-gray-600">Chat with us</span>
                      </a>
                      <a href="#" className="flex flex-col items-center gap-2 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="text-2xl">💬</span>
                        <span className="text-xs text-gray-600">Connect on Whatsapp</span>
                      </a>
                      <a href="#" className="flex flex-col items-center gap-2 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="text-2xl">☎️</span>
                        <span className="text-xs text-gray-600">Request a callback</span>
                      </a>
                    </div>
                  </div>
                  <Link href="#" className="flex items-center justify-center gap-2 mt-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <span>📋</span>
                    <span className="text-sm font-medium">View more</span>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <div
              className="relative"
              onMouseEnter={() => setHoveredMenu("expert")}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white border-0">
                <Phone className="w-4 h-4" />
                Talk to Expert
              </Button>

              {hoveredMenu === "expert" && (
                <div className="absolute right-0 mt-2 w-72 bg-white shadow-xl rounded-lg p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <h3 className="font-bold text-gray-900 mb-4">Contact our experts</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                      <span className="text-2xl">📞</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Helpline for buying a new policy</p>
                        <p className="text-blue-600 font-bold">1800-208-8787</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                      <span className="text-2xl">⚙️</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Helpline for existing policy</p>
                        <p className="text-blue-600 font-bold">1800-258-5970</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                      <span className="text-2xl">💷</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Helpline for claim</p>
                        <p className="text-blue-600 font-bold">1800-258-5881</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Button variant="outline" className="flex items-center gap-2 text-blue-600 border-blue-600 bg-transparent hover:bg-blue-50">
              <LogIn className="w-4 h-4" />
              Sign in
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link href="#" className="block px-3 py-2 text-gray-700">
              Insurance Products
            </Link>
            <Link href="#" className="block px-3 py-2 text-gray-700">
              Renew Your Policy
            </Link>
            <Link href="#" className="block px-3 py-2 text-gray-700">
              Claim
            </Link>
            <Link href="#" className="block px-3 py-2 text-gray-700">
              Support
            </Link>
            <div className="pt-2 space-y-2 px-3">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Talk to Expert
              </Button>
              <Button variant="outline" className="w-full text-blue-600 border-blue-600 bg-transparent hover:bg-blue-50">
                Sign in
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
