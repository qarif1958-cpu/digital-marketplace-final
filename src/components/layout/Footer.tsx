"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories } from "@/services/categoryService";

export default function Footer() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const timeoutPromise = new Promise<any[]>((resolve) =>
          setTimeout(() => resolve([]), 5000)
        );
        const data = await Promise.race([getCategories(), timeoutPromise]);
        if (!isMounted) return;
        const activeCategories = Array.isArray(data)
          ? data.filter((cat: any) => cat.status !== "inactive")
          : [];
        setCategories(activeCategories);
      } catch (error) {
        console.error("Footer categories fetch error:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand & Social Follow */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg.jpg"
                alt="Arif Findesk"
                className="w-11 h-11 rounded-full object-cover border-2 border-green-500"
              />
              <h3 className="text-2xl font-bold">
                Arif <span className="text-green-400">Findesk</span>
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Learn • Grow • Succeed. Finance, Share Market, Crypto, AI Tools, digital assets and custom services.
            </p>

            <h4 className="text-sm font-semibold text-gray-300 mb-3">
              Follow Us
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://www.youtube.com/@Ariffindesk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-red-600 transition-colors px-3.5 py-2 rounded-lg text-sm font-medium w-fit"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>Subscribe on YouTube</span>
              </a>

              <a
                href="https://www.instagram.com/mohammadaarifq001122/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-pink-600 transition-colors px-3.5 py-2 rounded-lg text-sm font-medium w-fit"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Follow on Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/mohammaddaariff01"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-blue-600 transition-colors px-3.5 py-2 rounded-lg text-sm font-medium w-fit"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Follow on Facebook</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3 text-gray-400">
              <Link href="/" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Home</Link>
              <Link href="/about" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">About</Link>
              <Link href="/faq" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">FAQ</Link>
              <Link href="/services" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Services</Link>
              <Link href="/contact" className="hover:text-green-400 hover:translate-x-1 transition-all block cursor-pointer">Contact</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <div className="flex flex-col gap-3 text-gray-400">
              {loading ? (
                <span className="text-sm text-gray-500">Loading...</span>
              ) : categories.length === 0 ? (
                <>
                  <Link href="/products" className="hover:text-green-400 hover:translate-x-1 transition-all block">All Products</Link>
                  <Link href="/categories" className="hover:text-green-400 hover:translate-x-1 transition-all block">Browse Categories</Link>
                  <Link href="/services" className="hover:text-green-400 hover:translate-x-1 transition-all block">Custom Services</Link>
                </>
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
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">WhatsApp Support Available</p>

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
            © 2026 Arif Findesk. All rights reserved.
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