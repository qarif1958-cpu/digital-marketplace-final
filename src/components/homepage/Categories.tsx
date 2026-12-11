"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories } from "@/services/categoryService";

const fallbackCategories = [
  { id: "f1", name: "Website Templates", slug: "website-templates" },
  { id: "f2", name: "AI Tools & Prompts", slug: "ai-tools" },
  { id: "f3", name: "Finance Guides", slug: "finance-guides" },
  { id: "f4", name: "Video & Scripts", slug: "video-scripts" },
  { id: "f5", name: "Custom Services", slug: "custom-services" },
];

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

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

        if (activeCategories.length > 0) {
          setCategories(activeCategories);
          setUsingFallback(false);
        } else {
          setCategories(fallbackCategories);
          setUsingFallback(true);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        if (isMounted) {
          setCategories(fallbackCategories);
          setUsingFallback(true);
        }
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
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Browse Categories
          </h2>
          <Link
            href="/categories"
            className="text-sm font-semibold text-teal-600 hover:text-teal-700"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-16 bg-slate-200 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((item) => (
              <Link
                href={usingFallback ? "/products" : `/categories/${item.slug}`}
                key={item.id}
              >
                <div className="bg-white p-5 rounded-xl shadow-sm text-center hover:shadow-md hover:text-teal-600 hover:-translate-y-1 transition-all cursor-pointer border border-slate-100 hover:border-teal-200 h-full flex items-center justify-center">
                  <span className="font-semibold text-slate-800 capitalize">
                    {item.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}