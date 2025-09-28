"use client";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/products";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-gray-900">
          Featured Products
        </h2>

        {/* প্রতিটি ক্যাটাগরি লুপ করে */}
        {categories.map((category, catIndex) => (
          <div key={catIndex} className="mb-16">
            {/* 🔥 ক্যাটাগরি নাম */}
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              {category.name}
            </h3>

            {/* 🔥 প্রতি ক্যাটাগরি থেকে ৪টি প্রোডাক্ট */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.products.slice(0, 4).map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </div>
        ))}

        {/* View All Products Button */}
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition font-semibold"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
