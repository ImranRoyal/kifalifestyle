"use client";
import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-pink-50 to-pink-100">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div className="text-center lg:text-left space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Welcome to <span className="text-pink-500">Kifa Lifestyle</span>
          </h1>
          <p className="text-gray-700 text-lg sm:text-xl">
            Your trusted B2B garments brand for wholesale <br />
            Kurti, Saree, Kids wear, Bedsheet and more.
          </p>
          
          {/* ✅ Responsive Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            {/* Contact Us Button (was View Products) */}
            <a
              href="/contact"
              className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition text-center text-sm sm:text-base"
            >
              Contact Us
            </a>

            {/* About Us Button (was Contact Us) */}
            <a
              href="/about"
              className="px-6 py-3 bg-white text-pink-500 border border-pink-500 rounded-lg shadow hover:bg-pink-50 transition text-center text-sm sm:text-base"
            >
              About Us
            </a>
          </div>
        </div>

        {/* Right Image / Banner */}
        <div className="flex justify-center">
          <img
            src="/banner.png"
            alt="Kifa Lifestyle banner Logo"
            className="w-60 lg:w-80 mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
