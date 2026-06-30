"use client";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useCart();
  const [formData, setFormData] = useState({ name: "", address: "", phone: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ඕඩර් එකේ විස්තර මැසේජ් එකක් විදියට හදනවා
    const message = `New Order Request!%0A%0AName: ${formData.name}%0AAddress: ${formData.address}%0APhone: ${formData.phone}%0A%0AItems: ${cart.map((item: { name: string }) => item.name).join(', ')}`;
    
    // කෙලින්ම WhatsApp එකට යවනවා (ඔයාගේ නම්බර් එක මෙතනට දාන්න)
    window.open(`https://wa.me/0717783633?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="bg-gray-800 p-6 rounded-xl max-w-lg mx-auto">
        <h2 className="text-xl mb-4">Total Items: {cart.length}</h2>
        
        {/* Cart එකේ තියෙන දේවල් පේන්න */}
        <div className="mb-6">
          {cart.map((item: { name: string; price: number }, index: number) => (
            <div key={index} className="flex justify-between border-b border-gray-700 py-2">
              <span>{item.name}</span>
              <span>Rs. {item.price.toLocaleString()}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500" 
            placeholder="Your Name" 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
          />
          <input 
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500" 
            placeholder="Address" 
            onChange={(e) => setFormData({...formData, address: e.target.value})} 
            required 
          />
          <input 
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500" 
            placeholder="Phone Number" 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
            required 
          />
          <button type="submit" className="w-full bg-blue-600 p-3 rounded font-bold hover:bg-blue-700 transition">
            Confirm Order via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}