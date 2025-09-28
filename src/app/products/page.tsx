"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const allProducts = categories.flatMap((cat) =>
    cat.products.map((p) => ({ ...p, category: cat.slug }))
  );

  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Our Products
          </h2>
          <p className="text-gray-300 mt-2 text-lg">
            Browse our exclusive collection by category
          </p>
        </div>

        {/* Category Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full py-2 rounded-full font-medium text-sm transition-all duration-200 ${
              selectedCategory === "all"
                ? "bg-pink-500 text-white shadow-md scale-105"
                : "bg-gray-200 text-gray-800 hover:bg-pink-100 hover:text-pink-500"
            }`}
          >
            All
          </button>
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full py-2 rounded-full font-medium text-sm transition-all duration-200 ${
                selectedCategory === cat.slug
                  ? "bg-pink-500 text-white shadow-md scale-105"
                  : "bg-gray-200 text-gray-800 hover:bg-pink-100 hover:text-pink-500"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </div>
    </div>
  );
}
