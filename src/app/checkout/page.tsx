"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { db } from "@/firebase/firestore";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ArrowLeft, CheckCircle2, Loader2, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    notes: "",
  });

  // Input change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Order Place karne ka function
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);

    try {
      // 🚀 Firebase me order ka poora data bhej rahe hain
      const orderRef = await addDoc(collection(db, "orders"), {
        customerDetails: {
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          notes: formData.notes,
        },
        items: cart.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: cartTotal,
        status: "pending", // Admin panel se isko active/completed kar sakte ho
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });

      setOrderId(orderRef.id);
      setIsSuccess(true);
      clearCart(); // Order hote hi jhola khali!
    } catch (error) {
      console.error("Order place karne me error aaya:", error);
      alert("Kuch galti hui bhai, dobara try karo!");
    } finally {
      setLoading(false);
    }
  };

  // 🎉 Agar Order Success ho gaya toh ye screen dikhegi
  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Order Placed Successfully! 🎉</h1>
        <p className="text-slate-600 text-center max-w-md mb-4">
          Bhai tumhara order makkhan ki tarah save ho gaya hai. Hum aapse jald hi WhatsApp par contact karenge.
        </p>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center mb-8 w-full max-w-xs">
          <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Order ID</p>
          <p className="text-sm font-mono font-bold text-slate-700 mt-1">{orderId}</p>
        </div>
        <Link 
          href="/"
          className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-medium transition-colors"
        >
          Homepage Par Wapas Jao
        </Link>
      </div>
    );
  }

  // 🛒 Agar cart khali hai toh checkout nahi karne dega
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 px-4">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Checkout ke liye jhole me saaman hona chahiye bhai!</h1>
        <Link href="/" className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium">
          Products Dekho
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <Link href="/cart" className="inline-flex items-center gap-2 text-slate-600 hover:text-teal-600 font-medium mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Cart
        </Link>

        <h1 className="text-3xl font-bold text-slate-800 mb-8">Billing & Checkout</h1>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          
          {/* Checkout Form */}
          <form onSubmit={handlePlaceOrder} className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-5">
            <h2 className="text-xl font-bold text-slate-800 border-b pb-3 mb-2">Apni Details Bharein</h2>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Poora Naam *</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Mohammad Arif"
                className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 transition-colors bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Ex: arif@example.com"
                className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 transition-colors bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">WhatsApp Number *</label>
              <input 
                type="tel" 
                name="whatsapp"
                required
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="Ex: 9118797950"
                className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 transition-colors bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Koi Special Note? (Optional)</label>
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Agar kuch alag se batana ho toh yahan likhein..."
                rows={4}
                className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 transition-colors bg-slate-50 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:bg-slate-400"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Order Process Ho Raha Hai...
                </>
              ) : (
                "Place Order (Confirm Karein)"
              )}
            </button>
          </form>

          {/* Mini Order Summary */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 border-b pb-3 mb-4">Order Summary</h2>
            
            <div className="divide-y max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="py-3 flex justify-between gap-2 text-sm">
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 line-clamp-1">{item.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-medium text-slate-700">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mt-4 space-y-3 text-slate-600">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-medium text-slate-800">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Delivery Charges</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between items-center">
                <span className="font-bold text-slate-800">Total</span>
                <span className="text-xl font-bold text-teal-600">₹{cartTotal}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}