"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories } from "@/services/categoryService";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase/firestore";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Bhai, sach me is category ko delete karna hai?");
    if (confirmDelete) {
      try {
        await deleteDoc(doc(db, "categories", id));
        setCategories(categories.filter((c) => c.id !== id));
        alert("Category successfully delete ho gayi! 🗑️");
      } catch (error) {
        console.error("Error deleting category:", error);
        alert("Delete karne me koi error aaya.");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Link
          href="/admin/categories/create"
          className="bg-teal-600 hover:bg-teal-700 transition-colors text-white px-4 py-2 rounded-lg font-medium"
        >
          + Add Category
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 font-medium">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="p-10 text-center text-gray-500 font-medium">
            Abhi koi category nahi hai. Nayi category add karo!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-4 font-semibold text-gray-600">Category Name</th>
                  <th className="p-4 font-semibold text-gray-600">Slug (URL)</th>
                  <th className="p-4 font-semibold text-gray-600">Status</th>
                  <th className="p-4 font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium">{category.name}</td>
                    <td className="p-4 text-gray-500 text-sm">{category.slug}</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {category.status}
                      </span>
                    </td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      {/* 🚀 YAHAN FIX KIYA HAI: Edit button lag gaya hai */}
                      <Link
                        href={`/admin/categories/edit/${category.id}`}
                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                      >
                        Edit
                      </Link>
                      
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}