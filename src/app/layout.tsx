"use client";

import "./globals.css";
import { useState } from "react";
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
      <head>
        <title>Arif Findesk | Learn • Grow • Succeed</title>
        <link rel="icon" href="/logo.jpg.jpg" />
      </head>
      <body>
        <CartProvider>
          <Header onMenuOpen={() => setMenuOpen(true)} />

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