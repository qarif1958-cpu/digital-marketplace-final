"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import Link from "next/link";
import { Loader2, SearchX, ArrowRight, Search } from "lucide-react";

// 🚀 Asli Search Logic (Next.js me isko Suspense me rakhna zaroori hota hai)
function SearchResults() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || ""; // URL se search word nikalna
  
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      setLoading(true);
      try {
        // Firebase se saare products lao
        const snapshot = await getDocs(collection(db, "products"));
        const allProducts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Jo word type kiya hai, usse milte-julte products filter karo
        if (searchQuery) {
          const lowerQuery = searchQuery.toLowerCase();
          const filtered = allProducts.filter((product: any) => 
            product.title?.toLowerCase().includes(lowerQuery) ||
            product.category?.toLowerCase().includes(lowerQuery) ||
            product.shortDescription?.toLowerCase().includes(lowerQuery)
          );
          setResults(filtered);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error("Search karne me error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchQuery]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-teal-600 font-medium gap-3">
        <Loader2 className="animate-spin" size={40} />
        <p className="text-slate-500">Products dhundh rahe hain... wait karo bhai</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Search className="text-teal-600" size={28} /> 
          Search Results
        </h1>
        <p className="text-slate-500 mt-2 text-lg">
          "{searchQuery}" ke liye {results.length} result(s) mile hain
        </p>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <SearchX size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-2">Kuch nahi mila bhai! 🤷‍♂️</h3>
          <p className="text-slate-500 mb-6">Tumne jo search kiya usse milta julta koi template ya script nahi hai.</p>
          <Link href="/categories" className="bg-teal-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
            Baaki Categories Dekho
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((product) => (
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
                <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">{product.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">{product.shortDescription}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-xl font-black text-teal-600">₹{product.salePrice}</span>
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
  );
}

// 🚀 Main Page component jo Suspense me wrap hai
export default function SearchPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="animate-spin text-teal-600" size={40} /></div>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}