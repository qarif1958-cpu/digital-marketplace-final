"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: any }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    alert("Mast! Product jhole me daal diya gaya hai 🛒");
  };

  return (
    <button
      onClick={handleAdd}
      className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 transition-colors text-white px-8 py-4 rounded-xl font-bold text-lg shadow-sm hover:shadow-md hover:-translate-y-1 w-full sm:w-auto"
    >
      <ShoppingCart className="mr-2" size={20} />
      Add to Cart
    </button>
  );
}