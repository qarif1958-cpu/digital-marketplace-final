"use client";

import Link from "next/link";
import { X } from "lucide-react";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: MobileMenuProps) {
  if (!open) return null;

  return (
    <>

      {/* Overlay */}

      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Drawer */}

      <div className="fixed top-0 left-0 h-full w-[280px] bg-white z-50 p-6">

        <div className="flex items-center justify-between mb-8">

          <h2 className="font-bold text-lg">
            Menu
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="flex flex-col gap-5">

          <Link href="/" onClick={onClose}>
            Home
          </Link>

          <Link
            href="/categories"
            onClick={onClose}
          >
            Categories
          </Link>

          <Link
            href="/services"
            onClick={onClose}
          >
            Custom Services
          </Link>

          <Link
            href="/reviews"
            onClick={onClose}
          >
            Reviews
          </Link>

          <Link
            href="/faq"
            onClick={onClose}
          >
            FAQ
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
          >
            Contact
          </Link>

          <hr />

          <Link
            href="https://wa.me/919999999999"
            className="bg-green-500 text-white px-4 py-3 rounded-lg text-center"
          >
            Chat on WhatsApp
          </Link>

        </div>

      </div>

    </>
  );
}