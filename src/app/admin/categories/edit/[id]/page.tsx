"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCategoryById, updateCategory } from "@/services/categoryService";

export default function EditCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [name, setName] = useState("");
  const [status, setStatus] = useState("active");

  // Page load hote hi purana data lana
  useEffect(() => {
    const fetchCategory = async () => {
      if (!id) return;
      const data = (await getCategoryById(id)) as any;
      
      if (data) {
        setName(data.name || "");
        setStatus(data.status || "active");
      } else {
        alert("Bhai, ye category database me nahi mili!");
      }
      setLoading(false);
    };
    
    fetchCategory();
  }, [id]);

  // Update button dabane par save karna
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setSaving(true);
      await updateCategory(id, name, status);
      
      alert("Category Updated Successfully! 🎉");
      router.push("/admin/categories"); // Save hone ke baad wapas table par bhejna
      
    } catch (error) {
      console.error("Error updating:", error);
      alert("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center text-xl font-bold text-gray-500">Purana data laa raha hu... Wait karo bhai...</div>;
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Edit Category</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Category Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-teal-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:border-teal-500 bg-white cursor-pointer"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Updating..." : "Update Category"}
        </button>
      </form>
    </div>
  );
}