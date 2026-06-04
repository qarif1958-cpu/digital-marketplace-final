"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Tumhara Jhola Khali Hai</h1>
        <p className="text-slate-500 mb-8 text-center max-w-md">
          Abhi tak tumne koi product add nahi kiya hai. Fatafat jao aur apne pasandida templates aur scripts add karo!
        </p>
        <Link 
          href="/"
          className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
        >
          Shopping Shuru Karein <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <img 
                  src={item.thumbnail || "https://placehold.co/150x150/eeeeee/999999?text=No+Image"} 
                  alt={item.title} 
                  className="w-24 h-24 object-cover rounded-xl border border-slate-100"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-lg line-clamp-1">{item.title}</h3>
                  <p className="text-teal-600 font-bold mt-1">₹{item.price}</p>
                  <p className="text-sm text-slate-500 mt-1">Quantity: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  title="Remove Item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            <div className="flex justify-end mt-4">
              <button 
                onClick={clearCart}
                className="text-sm text-red-500 hover:text-red-700 font-medium px-4 py-2"
              >
                Clear Entire Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-slate-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-800">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax & Fees</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800">Total Amount</span>
                  <span className="text-2xl font-bold text-teal-600">₹{cartTotal}</span>
                </div>
              </div>

              {/* 🚀 YAHAN CHANGE KIYA HAI: button ko Link component bana diya hai taaki ye asli checkout page par bhej sake */}
              <Link 
                href="/checkout"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-medium transition-colors flex justify-center items-center gap-2 text-center"
              >
                Proceed to Checkout <ArrowRight size={20} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}