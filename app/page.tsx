"use client";
import { useState } from "react";
import { phones } from "./data";
import { useCart } from "./context/CartContext";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  const categories = ["All", ...Array.from(new Set(phones.map((phone) => phone.category)))];
  const categoryCounts = categories.reduce<Record<string, number>>((acc, category) => {
    if (category === "All") {
      acc[category] = phones.length;
      return acc;
    }

    acc[category] = phones.filter((phone) => phone.category === category).length;
    return acc;
  }, {});

  const filteredPhones = phones.filter((phone) => {
    const matchesSearch = phone.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || phone.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="p-6 md:p-10">
      <div className="max-w-6xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl p-8 md:p-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Welcome to Mobile World</h1>
          <p className="text-lg text-blue-100 mb-6">Your trusted destination for premium smartphones and accessories</p>
          <p className="text-blue-100">Explore our collection of latest phones, cases, chargers, and more at unbeatable prices.</p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto mb-8 bg-gray-800 p-4 rounded-xl border border-gray-700 space-y-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-600 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl border p-3 text-left transition ${
                  isActive
                    ? "border-blue-500 bg-blue-600/20 text-white"
                    : "border-gray-700 bg-gray-900/70 text-gray-300 hover:border-blue-500 hover:text-white"
                }`}
              >
                <p className="font-semibold">{category}</p>
                <p className="text-sm text-gray-400">{categoryCounts[category]} items</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">
          {selectedCategory === "All" ? "All Products" : `${selectedCategory} Collection`}
        </h2>
        <p className="text-sm text-gray-400">{filteredPhones.length} items</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredPhones.length > 0 ? (
          filteredPhones.map((phone) => (
            <motion.div key={phone.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex h-full flex-col bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition">
                <Link href={`/phone/${phone.id}`} className="flex flex-1 flex-col">
                  <div className="mb-4 flex h-44 items-center justify-center rounded-xl bg-white/95 p-3">
                    <img src={phone.image} alt={phone.name} className="h-full w-full object-contain" />
                  </div>
                  <h2 className="text-xl font-bold line-clamp-2 min-h-[3.5rem]">{phone.name}</h2>
                  <p className="mt-2 text-sm text-gray-400">{phone.category}</p>
                  <p className="mt-3 text-blue-400 font-bold">Rs. {phone.price.toLocaleString()}</p>
                </Link>
                <button 
                  onClick={() => addToCart(phone)} 
                  className="mt-4 w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-400">No products found.</p>
        )}
      </div>
    </main>
  );
}