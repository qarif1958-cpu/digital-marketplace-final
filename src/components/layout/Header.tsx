"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { auth } from "@/firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";

interface HeaderProps {
  onMenuOpen: () => void;
}

export default function Header({ onMenuOpen }: HeaderProps) {
  const { totalItems } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim().length > 0) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 tracking-tight"
          >
            <img
              src="/logo.jpg.jpg"
              alt="Arif Findesk"
              className="w-10 h-10 rounded-full object-cover border-2 border-green-500 shadow-sm"
            />
            <span className="font-bold text-xl sm:text-2xl">
              <span className="text-slate-900">Arif</span>{" "}
              <span className="text-green-600">Findesk</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {!isSearchOpen && (
            <nav className="hidden md:flex gap-4 lg:gap-8 items-center font-medium text-sm lg:text-base text-slate-600 transition-all">
              <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
              <Link href="/products" className="hover:text-teal-600 transition-colors font-bold text-teal-700">All Products</Link>
              <Link href="/categories" className="hover:text-teal-600 transition-colors">Categories</Link>
              <Link href="/services" className="hover:text-teal-600 transition-colors">Custom Services</Link>
              <Link href="/faq" className="hover:text-teal-600 transition-colors">FAQ</Link>
              <Link href="/contact" className="hover:text-teal-600 transition-colors">Contact</Link>
            </nav>
          )}

          {/* Right Side */}
          <div className="flex items-center gap-3">

            {/* SEARCH BAR */}
            <div className="hidden md:flex items-center">
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center animate-in slide-in-from-right-4 duration-300">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-10 border border-teal-600 border-r-0 rounded-l-lg px-4 text-sm outline-none w-48 lg:w-64 focus:ring-1 focus:ring-teal-600"
                  />
                  <button
                    type="submit"
                    className="h-10 px-3 bg-teal-600 text-white hover:bg-teal-700 transition-colors"
                  >
                    <Search size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="h-10 px-3 border border-l-0 border-slate-200 rounded-r-lg text-slate-400 hover:text-red-500 hover:bg-slate-50 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center justify-center w-10 h-10 border rounded-lg text-slate-600 hover:border-teal-600 hover:text-teal-600 transition-colors"
                >
                  <Search size={18} />
                </button>
              )}
            </div>

            {/* Account / Login Button */}
            <Link
              href={isLoggedIn ? "/account" : "/login"}
              className={`hidden md:flex items-center justify-center w-10 h-10 border rounded-lg transition-colors ${
                isLoggedIn ? "border-teal-600 text-teal-600 bg-teal-50" : "text-slate-600 hover:border-teal-600 hover:text-teal-600"
              }`}
              title={isLoggedIn ? "My Account" : "Login"}
            >
              <User size={18} />
            </Link>

            {/* Cart Button */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center w-10 h-10 border rounded-lg text-slate-600 hover:border-teal-600 hover:text-teal-600 transition-colors"
            >
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* WhatsApp Link */}
            <a
              href="https://wa.me/919118797950"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex bg-green-500 hover:bg-green-600 transition-colors text-white px-4 py-2 rounded-lg font-medium"
            >
              WhatsApp
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={onMenuOpen}
              className="md:hidden text-slate-600 hover:text-teal-600 transition-colors"
            >
              <Menu size={26} />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}