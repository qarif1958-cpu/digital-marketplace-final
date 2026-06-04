"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { getCategories } from "@/services/categoryService";

export default function CategoryDetailsPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // 🚀 YAHAN FIX KIYA HAI: (await getCategories()) as any[] laga diya
        const categories = (await getCategories()) as any[];
        const currentCategory = categories.find((c) => c.slug === slug);
        
        const exactCategoryName = currentCategory 
          ? currentCategory.name 
          : slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
          
        setCategoryName(exactCategoryName);

        const q = query(
          collection(db, "products"), 
          where("category", "==", exactCategoryName)
        );
        
        const snapshot = await getDocs(q);
        const fetchedProducts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching category products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  return (
    <PageWrapper title={`${categoryName} Products`}>
      {loading ? (
        <div className="py-20 text-center text-lg text-gray-500 font-medium">
          Products dhundh raha hu... Wait karo bhai...
        </div>
      ) : products.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Koi Product Nahi Mila</h2>
          <p className="text-gray-500">Is category me abhi tak koi product add nahi kiya gaya hai.</p>
          <Link href="/" className="inline-block mt-6 bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
            Go to Home
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {products.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id}>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group cursor-pointer h-full flex flex-col">
                {/* Image Section */}
                <div className="h-48 overflow-hidden bg-gray-100 relative">
                  {product.thumbnail ? (
                    <img 
                      src={product.thumbnail} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                  )}
                </div>
                
                {/* Text Section */}
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-teal-600 transition-colors line-clamp-2">
                    {product.title}
                  </h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-teal-600 text-xl">₹{product.salePrice}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">₹{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}