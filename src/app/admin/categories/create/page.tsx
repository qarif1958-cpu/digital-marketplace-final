"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCategory } from "@/services/categoryService";

export default function CreateCategoryPage() {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Agar kisi ne khali form submit kar diya toh rok do
    if (!name.trim()) return; 

    try {
      setSaving(true);
      // Seedha humara smart engine call hoga
      await createCategory(name);
      
      alert("Category Successfully Created! 🎉");
      // Save hote hi wapas list wale page par bhej dega
      router.push("/admin/categories"); 
      
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Create Category</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Category Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Website Templates"
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
          />
          <p className="text-xs text-gray-400 mt-2 font-medium">
            URL (slug) automatically background me ban jayega.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-6 w-full bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving Category..." : "Save Category"}
        </button>
      </form>
    </div>
  );
}