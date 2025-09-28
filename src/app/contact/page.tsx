"use client";

import EnquiryForm from "@/components/EnquiryForm";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left side - Contact Info */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-6">
            Any wholesale enquiry? Feel free to reach out to us.
          </p>
          <ul className="space-y-3 text-gray-800">
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-red-600" /> {/* Location → red */}
              21, Rupchand Roy Street, Burrabazar, Kolkata – 700007
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-green-600" /> {/* Phone → green */}
              +91 9091974163
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-yellow-600" /> {/* Email → yellow */}
              info@kifa.com
            </li>
          </ul>

          {/* ✅ WhatsApp Button */}
          <div className="mt-6">
            <WhatsAppButton
              message="Hello Kifa Lifestyle, I want to know more about your wholesale products."
              label="Enquiry"
            />
          </div>
        </div>

        {/* Right side - Enquiry Form */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Send us an Enquiry</h2>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
