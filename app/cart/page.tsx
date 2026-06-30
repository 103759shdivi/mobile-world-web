"use client";
import { useCart } from "../context/CartContext"; // 1. මේක අනිවාර්යයෙන්ම තියෙන්න ඕනේ

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart(); // 2. මෙන්න මෙතනින් තමයි මේවා ගන්න ඕනේ
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="p-10 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cart.map((phone: any) => {
            const itemTotal = phone.price * phone.quantity;

            return (
              <div key={phone.id} className="flex flex-col gap-3 bg-gray-800 p-4 rounded-lg md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-bold">{phone.name}</h2>
                  <p className="text-sm text-gray-400">Rs. {phone.price.toLocaleString()} each</p>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(phone.id, -1)} className="bg-gray-600 px-3 py-1 rounded">-</button>
                  <span className="font-bold">{phone.quantity}</span>
                  <button onClick={() => updateQuantity(phone.id, 1)} className="bg-gray-600 px-3 py-1 rounded">+</button>
                </div>

                <p className="font-semibold text-blue-400">Item total: Rs. {itemTotal.toLocaleString()}</p>

                <button
                  onClick={() => removeFromCart(phone.id)}
                  className="text-red-500 font-bold"
                >
                  Remove
                </button>
              </div>
            );
          })}

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mt-2">
            <div className="flex items-center justify-between text-xl font-bold">
              <span>Grand Total</span>
              <span>Rs. {totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}