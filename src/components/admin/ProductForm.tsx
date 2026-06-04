"use client";

import { useState, useEffect } from "react";
import { createProduct } from "@/services/productService"; 
import { getCategories } from "@/services/categoryService"; // Naya import live categories ke liye

export default function ProductForm() {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [originalPrice, setOriginalPrice] = useState(""); 
  const [salePrice, setSalePrice] = useState("");         
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [featured, setFeatured] = useState(false);        
  
  // Naya state categories ki list store karne ke liye
  const [categoriesList, setCategoriesList] = useState<any[]>([]);

  // Page khulte hi database se saari categories lekar aayega
  useEffect(() => {
    const loadCategories = async () => {
      const data = await getCategories();
      setCategoriesList(data);
    };
    loadCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!category) {
      alert("Bhai, pehle koi category select karo!");
      return;
    }

    try {
      setLoading(true);
      
      await createProduct({
        title,
        category, // Selected dropdown value save hogi
        originalPrice: Number(originalPrice),
        salePrice: Number(salePrice),
        shortDescription: description,
        thumbnail: imageUrl,
        featured,
      });

      alert("Product Created Successfully! 🎉");
      
      setTitle("");
      setCategory("");
      setOriginalPrice("");
      setSalePrice("");
      setDescription("");
      setImageUrl("");
      setFeatured(false);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Product Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 outline-none focus:border-teal-500"
          placeholder="Product name likho"
        />
      </div>

      {/* 🚀 UPGRADED: Manual Input ki jagah ab Dropdown Select Input hai */}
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
            placeholder="e.g. 1000"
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
            placeholder="e.g. 800"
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
          placeholder="Description likho"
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
          placeholder="Image URL paste karo"
        />
      </div>

      <div className="flex items-center gap-3 mt-4 p-4 bg-gray-50 border rounded-lg">
        <input
          type="checkbox"
          id="featured"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
          className="w-5 h-5 text-teal-600 rounded cursor-pointer"
          style={{ accentColor: "#0d9488" }}
        />
        <label htmlFor="featured" className="text-sm font-medium cursor-pointer">
          Mark as Featured Product (Homepage par dikhega)
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-teal-600 text-white py-3 mt-2 rounded font-medium hover:bg-teal-700 disabled:opacity-50 transition-colors"
      >
        {loading ? "Saving..." : "Add Product"}
      </button>
    </form>
  );
}