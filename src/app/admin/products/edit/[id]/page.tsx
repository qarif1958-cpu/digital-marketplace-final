"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProductById, updateProduct } from "@/services/productService";
import { getCategories } from "@/services/categoryService"; // Naya import

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categoriesList, setCategoriesList] = useState<any[]>([]); // Categories ke liye state

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  useEffect(() => {
    // 1. Categories load karna
    const fetchCategories = async () => {
      const data = await getCategories();
      setCategoriesList(data);
    };

    // 2. Product ka purana data load karna
    const fetchProduct = async () => {
      if (!id) return;
      const data = (await getProductById(id)) as any;
      
      if (data) {
        setTitle(data.title || "");
        setCategory(data.category || "");
        setOriginalPrice(data.originalPrice?.toString() || "");
        setSalePrice(data.salePrice?.toString() || "");
        setDescription(data.shortDescription || "");
        setImageUrl(data.thumbnail || "");
        setFeatured(data.featured || false);
      } else {
        alert("Bhai, ye product database me nahi mila!");
      }
      setLoading(false);
    };
    
    fetchCategories();
    fetchProduct();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) {
      alert("Bhai, pehle koi category select karo!");
      return;
    }

    try {
      setSaving(true);
      await updateProduct(id, {
        title,
        category, // Selected dropdown value
        originalPrice: Number(originalPrice),
        salePrice: Number(salePrice),
        shortDescription: description,
        thumbnail: imageUrl,
        featured,
      });
      
      alert("Product Successfully Update Ho Gaya! 🎉");
      router.push("/admin/products"); 
      
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center text-xl font-bold text-gray-500">Purana data laa raha hu... Wait karo bhai...</div>;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Edit Product</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Product Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
          />
        </div>

        {/* 🚀 UPGRADED: Yahan par ab Text input ki jagah Dropdown aa gaya hai */}
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500 bg-white cursor-pointer"
          >
            <option value="">-- Category Chuno --</option>
            {categoriesList.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Original Price (₹)</label>
            <input
              type="number"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              required
              className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Sale Price (₹)</label>
            <input
              type="number"
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              required
              className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex items-center gap-3 mt-4 p-4 bg-gray-50 border rounded-lg">
          <input
            type="checkbox"
            id="featured"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="w-5 h-5 text-teal-600 rounded cursor-pointer"
          />
          <label htmlFor="featured" className="text-sm font-medium cursor-pointer">
            Mark as Featured Product
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-blue-600 text-white py-3 mt-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}