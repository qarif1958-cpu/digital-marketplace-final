"use client";

import "./globals.css";
import { useState } from "react";

// 🚀 Apna naya Cart wala jadoo yahan import kiya
import { CartProvider } from "@/context/CartContext";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body>
        
        {/* 🚀 CartProvider ki chhatrie poori website par laga di */}
        <CartProvider>
          
          <Header
            onMenuOpen={() => setMenuOpen(true)}
          />

          <MobileMenu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
          />

          {children}

          <Footer />

        </CartProvider>

      </body>
    </html>
  );
}