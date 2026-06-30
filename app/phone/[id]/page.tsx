"use client";
import { phones } from "../../data";
import { useCart } from "../../context/CartContext";
import { useParams } from "next/navigation";

export default function PhoneDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const phone = phones.find((p) => p.id === Number(id));

  if (!phone) return <p className="text-center text-white">Phone not found!</p>;

  const isPhone = phone.category === "Android" || phone.category === "iPhone";
  const description = isPhone
    ? "High-performance smartphone with modern design, smooth performance, and great camera quality."
    : `${phone.category} designed for everyday convenience and reliable use.`;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10 flex flex-col md:flex-row gap-10">
      <div className="w-full md:w-1/2 bg-white rounded-2xl p-10">
        <img src={phone.image} alt={phone.name} className="w-full h-96 object-contain" />
      </div>
      <div className="w-full md:w-1/2">
        <h1 className="text-5xl font-bold mb-4">{phone.name}</h1>
        <p className="text-3xl text-blue-400 font-bold mb-6">Rs. {phone.price.toLocaleString()}</p>
        <div className="bg-gray-800 p-6 rounded-xl mb-6">
          <h3 className="text-xl font-semibold mb-2">Details:</h3>
          <p className="text-sm text-gray-400 mb-3">{description}</p>
          <p className="text-sm text-gray-400 mb-1">Category: {phone.category}</p>
          {isPhone ? (
            <>
              <p>RAM: {phone.specs?.ram ?? "—"}</p>
              <p>Storage: {phone.specs?.storage ?? "—"}</p>
            </>
          ) : (
            <p>Perfect for daily use, travel, and quick charging or audio needs.</p>
          )}
        </div>
        <button 
          onClick={() => addToCart(phone)} 
          className="bg-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}