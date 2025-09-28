import React from "react";
import { FaPhoneAlt, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left side: Company Info */}
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-lg font-semibold text-white">Kifa Lifestyle</h3>
          <p className="text-sm text-gray-400 max-w-md">
            A trusted B2B garments brand delivering high-quality wholesale
            collections including Kurti, Saree, Kids Wear, Bedsheets, and more.
          </p>
        </div>

        {/* Right side: Contact & Social */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center">
          
          {/* Contact Info */}
          <div className="flex flex-row gap-6 text-sm items-center">
            <a
              href="tel:+919091974163"
              className="flex items-center gap-2 hover:text-yellow-400 transition-all duration-300"
            >
              <FaPhoneAlt className="text-base" /> 
              <span>+91 9091974163</span>
            </a>
            <a
              href="mailto:info@kifalifestyle.com"
              className="flex items-center gap-2 hover:text-blue-400 transition-all duration-300"
            >
              <FaEnvelope className="text-base" /> 
              <span>info@kifalifestyle.com</span>
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <a
              href="https://www.instagram.com/kifalifestyle"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:text-pink-400 transition-transform duration-300 transform hover:scale-110"
            >
              <FaInstagram className="w-6 h-6" />
            </a>
            <a
              href="https://www.facebook.com/p/KIFA-100054211373930"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-500 transition-transform duration-300 transform hover:scale-110"
            >
              <FaFacebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-xs text-gray-500">
        © 2025 Kifa Lifestyle. All rights reserved.
      </div>
    </footer>
  );
}
