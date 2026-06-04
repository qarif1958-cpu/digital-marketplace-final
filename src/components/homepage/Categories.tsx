"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories } from "@/services/categoryService"; // Firebase engine import kiya

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Page khulte hi database se live categories aayengi
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        // Sirf active categories hi homepage par dikhayenge
        const activeCategories = data.filter((cat: any) => cat.status === "active");
        setCategories(activeCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">
          Browse Categories
        </h2>

        {loading ? (
          <div className="text-center text-gray-500 py-10 font-medium">
            Loading Categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center text-gray-500 py-10 font-medium">
            Abhi koi category nahi hai.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((item) => (
              <Link href={`/categories/${item.slug}`} key={item.id}>
                <div className="bg-white p-5 rounded-xl shadow-sm text-center hover:shadow-md hover:text-teal-600 hover:-translate-y-1 transition-all cursor-pointer border border-transparent hover:border-teal-100 h-full flex items-center justify-center">
                  <span className="font-medium capitalize">{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}