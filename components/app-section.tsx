"use client";

import React from "react";
import { FiCheck } from "react-icons/fi";
import Image from "next/image";

export default function AppSection() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-white px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <h2 className="mb-2 text-4xl font-bold text-slate-900">
              Get the InsureTech app
            </h2>
            <div className="mb-8 h-1 w-24 bg-blue-600"></div>
            <p className="mb-8 text-slate-600">
              Get control of all your insurance needs anywhere, anytime
            </p>

            {/* Features List */}
            <div className="mb-8 space-y-4">
              <div className="flex items-start gap-3">
                <FiCheck className="mt-1 text-2xl text-green-600 flex-shrink-0" />
                <p className="text-slate-700">
                  Compare different insurance policies
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FiCheck className="mt-1 text-2xl text-green-600 flex-shrink-0" />
                <p className="text-slate-700">
                  Buy, store and share all your policies online
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FiCheck className="mt-1 text-2xl text-green-600 flex-shrink-0" />
                <p className="text-slate-700">
                  Track your policy status on the go
                </p>
              </div>
              <div className="flex items-start gap-3">
                <FiCheck className="mt-1 text-2xl text-green-600 flex-shrink-0" />
                <p className="text-slate-700">
                  Download your policy with a single tap
                </p>
              </div>
            </div>

            <p className="mb-6 text-slate-700 font-semibold">
              Download our app from
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-white transition-transform hover:scale-105"
              >
                <span>📱</span>
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-white transition-transform hover:scale-105"
              >
                <span>🍎</span>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right - App Mock-ups */}
          <div className="flex items-center justify-center">
            <div className="relative h-96 w-full max-w-sm">
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 rounded-3xl border-8 border-slate-900 bg-white p-2 shadow-2xl">
                <div className="h-80 w-40 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-900 flex items-center justify-center text-white text-center p-4">
                  <div>
                    <p className="font-bold mb-2">Premium Plans</p>
                    <p className="text-sm">Compare and choose</p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 left-1/2 rounded-3xl border-8 border-slate-900 bg-white p-2 shadow-2xl">
                <div className="h-80 w-40 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-900 flex items-center justify-center text-white text-center p-4">
                  <div>
                    <p className="font-bold mb-2">My Policies</p>
                    <p className="text-sm">All in one place</p>
                  </div>
                </div>
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 rounded-3xl border-8 border-red-400 bg-white p-2 shadow-2xl">
                <div className="h-80 w-40 rounded-2xl bg-gradient-to-b from-red-500 to-red-700 flex items-center justify-center text-white text-center p-4">
                  <div>
                    <p className="font-bold mb-2">Car Insurance</p>
                    <p className="text-sm">Easy claims</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
