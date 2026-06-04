"use client";

import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import Link from "next/link";
import { Loader2, ArrowRight, PackageOpen } from "lucide-react";

export default function AllProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        
        let list = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // 🚀 BADA FIX: Yahan 'a: any' aur 'b: any' likh diya, ab TypeScript error nahi dega
        list.sort((a: any, b: any) => {
          const dateA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
          const dateB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
          return dateB - dateA;
        });

        setProducts(list);
      } catch (error) {
        console.error("Products lane me error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-teal-600 font-medium gap-3">
        <Loader2 className="animate-spin" size={40} />
        <p className="text-slate-500">Poori dukaan ka stock nikal rahe hain... wait karo bhai</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
            <PackageOpen className="text-teal-600" size={36} />
            All Products
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Website templates, apps, video edits, custom songs aur bohot kuch! 
            Hamara saara digital stock yahan dekhein.
          </p>
          <div className="mt-4 text-sm font-bold text-teal-700 bg-teal-50 inline-block px-4 py-2 rounded-full border border-teal-100">
            Total Available Items: {products.length}
          </div>
        </div>

        {/* 📦 PRODUCTS GRID */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <PackageOpen size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">Dukaan Abhi Khali Hai</h3>
            <p className="text-slate-500">Admin panel se naye products add karo bhai!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={product.thumbnail || "https://placehold.co/600x400/eeeeee/999999?text=No+Image"} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.category && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-700 shadow-sm">
                      {product.category}
                    </span>
                  )}
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">{product.title || "Unnamed Product"}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">{product.shortDescription || "No description available."}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xl font-black text-teal-600">₹{product.salePrice || 0}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-slate-400 line-through ml-2">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <Link 
                      href={`/product/${product.id}`}
                      className="w-10 h-10 bg-slate-50 hover:bg-teal-600 hover:text-white text-slate-600 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}