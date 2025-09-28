"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="Kifa Lifestyle Logo"
            className="h-8 w-auto"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="text-gray-700 hover:text-pink-600 font-medium">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-pink-600 font-medium">
            Products
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-pink-600 font-medium">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-pink-600 font-medium">
            Contact
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <span className="text-2xl">✖</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col space-y-4 px-6 py-4">
            <Link href="/" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-pink-600 font-medium">
              Home
            </Link>
            <Link href="/products" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-pink-600 font-medium">
              Products
            </Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-pink-600 font-medium">
              About
            </Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-pink-600 font-medium">
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
