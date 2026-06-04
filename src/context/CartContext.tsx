"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Cart me jo item jayega uska design
interface CartItem {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

// Cart ke saare features ki list
interface CartContextType {
  cart: CartItem[];
  addToCart: (item: any) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // 🚀 Jadoo: Page refresh hone par bhi cart ka saaman udhna nahi chahiye (Local Storage se wapas layega)
  useEffect(() => {
    const savedCart = localStorage.getItem("digital_store_cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Jab bhi cart me kuch naya aaye, usko Browser me save kar do
  useEffect(() => {
    localStorage.setItem("digital_store_cart", JSON.stringify(cart));
  }, [cart]);

  // Saaman Cart me dalne ka function
  const addToCart = (product: any) => {
    setCart((prev) => {
      // Check karo ki saaman pehle se cart me hai ya nahi
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        // Agar hai, toh bas uski quantity badha do
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Agar nahi hai, toh naya saaman add karo
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.salePrice || product.originalPrice || 0,
          thumbnail: product.thumbnail || "",
          quantity: 1,
        },
      ];
    });
  };

  // Saaman Cart se nikalne ka function
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Pura cart khali karne ka function
  const clearCart = () => setCart([]);

  // Total items aur Total Price nikalna
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalItems, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Ye hook hum website me kahin bhi use karenge cart access karne ke liye
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart ko CartProvider ke andar hi use karna padega");
  }
  return context;
}