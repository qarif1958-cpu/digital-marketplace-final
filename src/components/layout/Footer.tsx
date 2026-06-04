"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories } from "@/services/categoryService"; // 🚀 Firebase connection import

export default function Footer() {
  const [categories, setCategories] = useState<any[]>([]);

  // Page load hote hi database se asli categories laana
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        // Sirf active categories dikhayenge
        const activeCategories = data.filter((cat: any) => cat.status === "active");
        setCategories(activeCategories);
      } catch (error) {
        console.error("Footer categories fetch error:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              DigitalStore
            </h3>
            <p className="text-gray-400">
              Templates, source code, videos, digital assets and custom services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3 text-gray-400">
              <Link href="/" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Home</Link>
              <Link href="/about" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">About</Link>
              <Link href="/faq" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">FAQ</Link>
              <Link href="/services" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Services</Link>
              <Link href="/contact" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Contact</Link>
            </div>
          </div>

          {/* 🚀 UPGRADED: Live Firebase Categories */}
          <div>
            <h4 className="font-semibold mb-4">
              Categories
            </h4>
            <div className="flex flex-col gap-3 text-gray-400">
              {categories.length === 0 ? (
                <span className="text-sm">Loading categories...</span>
              ) : (
                categories.map((cat) => (
                  <Link 
                    key={cat.id} 
                    href={`/categories/${cat.slug}`} 
                    className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer capitalize"
                  >
                    {cat.name}
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">
              Contact
            </h4>
            <p className="text-gray-400">
              WhatsApp Support Available
            </p>
            
            <a
              href="https://wa.me/919118797950"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-green-500 hover:bg-green-600 transition-colors px-4 py-2 rounded-lg text-white font-medium"
            >
              Chat Now
            </a>
            
            <p className="text-gray-400 mt-5 text-sm">
              Email: qarif1958@gmail.com
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-sm text-gray-400">
            © 2026 DigitalStore
          </p>
          <div className="flex gap-5 text-sm text-gray-400">
            <Link href="/privacy-policy" className="hover:text-green-400 transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-green-400 transition-colors cursor-pointer">
              Terms & Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-green-400 transition-colors cursor-pointer">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}