"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center text-white">
      {/* මෙතන තමයි අලුත් ලෝගෝ එක */}
      <div className="text-2xl font-extrabold tracking-tighter">
        <span className="text-white">Mobile</span>
        <span className="text-blue-400">World</span>
      </div>

      <div className="flex gap-4">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <Link href="/cart" className="relative">
          🛒 Cart ({cart.reduce((sum: number, item: any) => sum + item.quantity, 0)})
        </Link>
      </div>
    </nav>
  );
}