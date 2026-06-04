"use client";

import Link from "next/link";
import { X, Search, User, ShoppingCart } from "lucide-react";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 left-0 h-full w-[280px] bg-white z-50 p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg text-teal-700">Menu</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-md">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="mb-6 flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-gray-50">
          <Search className="w-5 h-5 text-gray-500 mr-2" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>

        <div className="flex flex-col gap-4">
          <Link href="/" onClick={onClose} className="font-medium text-gray-700 hover:text-teal-600">
            Home
          </Link>

          {/* ADDED: All Products */}
          <Link href="/products" onClick={onClose} className="font-bold text-teal-600">
            All Products
          </Link>

          <Link href="/categories" onClick={onClose} className="font-medium text-gray-700 hover:text-teal-600">
            Categories
          </Link>

          <Link href="/services" onClick={onClose} className="font-medium text-gray-700 hover:text-teal-600">
            Custom Services
          </Link>

          <Link href="/faq" onClick={onClose} className="font-medium text-gray-700 hover:text-teal-600">
            FAQ
          </Link>

          <Link href="/contact" onClick={onClose} className="font-medium text-gray-700 hover:text-teal-600">
            Contact
          </Link>

          <hr className="my-2 border-gray-200" />

          {/* ADDED: Account & Cart for Mobile */}
          <Link href="/account" onClick={onClose} className="flex items-center gap-3 font-medium text-gray-700 hover:text-teal-600">
            <User className="w-5 h-5" /> My Account
          </Link>
          
          <Link href="/cart" onClick={onClose} className="flex items-center gap-3 font-medium text-gray-700 hover:text-teal-600">
            <ShoppingCart className="w-5 h-5" /> Cart
          </Link>

          <hr className="my-2 border-gray-200" />

          {/* Note: Updated with your real WhatsApp number */}
          <a
            href="https://wa.me/919118797950"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg text-center font-medium transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}