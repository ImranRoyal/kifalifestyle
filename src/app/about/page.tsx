"use client";
import { useState } from "react";
import Link from "next/link";
import { FaCheckCircle, FaUsers, FaCogs, FaTag } from "react-icons/fa";

export default function AboutPage() {
  const [showMore, setShowMore] = useState(false);
  const brandColor = "text-pink-500"; // Brand color

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero/About Intro */}
      <section className="py-20 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="text-black">About </span>
          <span className={brandColor}>Kifa Lifestyle</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-4">
          A trusted textile manufacturing partner since 2017, supplying Sarees,
          Kurtis, Bedsheets, Kids Collection, and Handloom products for
          wholesale buyers and distributors.
        </p>

        <button
          onClick={() => setShowMore(!showMore)}
          className={`underline hover:opacity-80 transition mb-6 font-medium ${brandColor}`}
        >
          {showMore ? "Hide Company Profile" : "Read More"}
        </button>

        {/* Expandable Company Profile */}
        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            showMore ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8 text-left text-gray-800 space-y-5">
            <p>
              <strong>Kifa Lifestyle</strong> is a Kolkata-based GST-registered
              textile manufacturing company, operational since 2015. We provide
              high-quality wholesale products with competitive pricing.
            </p>

            <p>
              📍 <strong>Address:</strong> 21, Rupchand Roy Street, Burrabazar,
              Kolkata – 700007 <br />
              🧾 <strong>GST No.:</strong> 19ANMPM2769D1ZN
            </p>

            <p>
              🛍️ <strong>Products:</strong> Sarees (Georgette, Silk,
              Maheshwari, Partywear), Cotton Bedsheets, Kurtis & Women’s Apparel
              <br />
              🧵 <strong>Fabrics:</strong> Cotton, Silk, Georgette, Net <br />
              ✨ <strong>Work:</strong> Hand/Machine Embroidery, Zari, Resham
            </p>

            <p>
              👥 <strong>Management & Team:</strong> <br />
              CEO/Partner: Dipesh Sureka <br />
              Partner: Bhagwati Pankaj Mohata <br />
              Team Size: 11–25 Employees
            </p>

            <p>
              🚚 <strong>Operations & Policies:</strong> Payments via
              Cheque/Net Banking | Shipping by Road/Cargo (within a week) |
              Easy 7-day return on select products.
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link
            href="/products"
            className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition font-semibold"
          >
            View Products
          </Link>
          <Link
            href="/contact"
            className="border border-pink-500 text-pink-500 px-6 py-3 rounded-lg shadow hover:bg-pink-50 transition font-semibold"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Our Facility (Company Images) */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Our Facility
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { img: "facility1.jpg" },
            { img: "facility2.jpg" },
            { img: "facility3.jpg" },
            { img: "facility4.jpg" },
          ].map((c, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition transform hover:scale-105"
            >
              <div className="w-full aspect-square bg-white flex items-center justify-center">
                <img
                  src={c.img}
                  alt={`Facility ${i + 1}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing Highlights */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Why Choose Kifa Lifestyle
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
            <FaCheckCircle className={`w-6 h-6 mt-1 ${brandColor}`} />
            <p className="text-gray-900">
              Consistent MOQ & Bulk Pricing for all products
            </p>
          </div>
          <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
            <FaTag className={`w-6 h-6 mt-1 ${brandColor}`} />
            <p className="text-gray-900">Custom Label / OEM Services available</p>
          </div>
          <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
            <FaCogs className={`w-6 h-6 mt-1 ${brandColor}`} />
            <p className="text-gray-900">Export-Ready Manufacturing Unit</p>
          </div>
          <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
            <FaUsers className={`w-6 h-6 mt-1 ${brandColor}`} />
            <p className="text-gray-900">
              Trusted by Retailers & Distributors nationwide
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
