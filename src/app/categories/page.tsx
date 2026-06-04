"use client";

import { useEffect, useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import { getCategories } from "@/services/categoryService";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        // Sirf active categories dikhayenge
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
    <PageWrapper title="All Categories">
      {loading ? (
        <div className="py-20 text-center text-lg text-gray-500 font-medium">
          Loading categories... Wait karo bhai...
        </div>
      ) : categories.length === 0 ? (
        <div className="py-20 text-center text-lg text-gray-500 font-medium">
          Abhi koi category nahi hai.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {categories.map((category) => (
            <Link href={`/categories/${category.slug}`} key={category.id}>
              <div className="border rounded-xl p-6 bg-white text-black shadow-sm hover:shadow-md hover:border-teal-500 hover:-translate-y-1 transition-all cursor-pointer h-full flex flex-col justify-center">
                <h2 className="font-semibold text-lg capitalize">{category.name}</h2>
                <p className="text-sm text-teal-600 mt-2 font-medium">View Products →</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}