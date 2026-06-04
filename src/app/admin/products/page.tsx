"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "@/firebase/firestore";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Firebase se products laane ka function
  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, "products"));
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Asli Delete Function
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Bhai, sach me is product ko delete karna hai?");
    if (confirmDelete) {
      try {
        await deleteDoc(doc(db, "products", id));
        // Table se bhi turant hata do (bina page refresh kiye)
        setProducts(products.filter((p) => p.id !== id));
        alert("Product successfully delete ho gaya! 🗑️");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Delete karne me koi error aaya.");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link
          href="/admin/products/create"
          className="bg-teal-600 hover:bg-teal-700 transition-colors text-white px-4 py-2 rounded-lg font-medium"
        >
          + Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 font-medium">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="p-10 text-center text-gray-500 font-medium">
            Abhi koi product nahi hai. Naya product add karo!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-4 font-semibold text-gray-600">Image</th>
                  <th className="p-4 font-semibold text-gray-600">Title</th>
                  <th className="p-4 font-semibold text-gray-600">Category</th>
                  <th className="p-4 font-semibold text-gray-600">Price</th>
                  <th className="p-4 font-semibold text-gray-600">Featured</th>
                  <th className="p-4 font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      {product.thumbnail ? (
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-12 h-12 object-cover rounded-md"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-md"></div>
                      )}
                    </td>
                    <td className="p-4 font-medium">{product.title}</td>
                    <td className="p-4 text-gray-600">{product.category}</td>
                    <td className="p-4">
                      <div className="font-semibold text-teal-600">₹{product.salePrice}</div>
                      <div className="text-xs text-gray-400 line-through">₹{product.originalPrice}</div>
                    </td>
                    <td className="p-4">
                      {product.featured ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">YES</span>
                      ) : (
                        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">NO</span>
                      )}
                    </td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      {/* 🚀 YAHAN PAR BUTTON KO LINK MEIN BADAL DIYA HAI */}
                      <Link
                        href={`/admin/products/edit/${product.id}`}
                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded text-sm font-medium transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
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