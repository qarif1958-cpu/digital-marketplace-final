"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { Star, Trash2, Loader2, MessageSquare, Package } from "lucide-react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setReviews(list);
      } catch (error) {
        console.error("Reviews lane me error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleDeleteReview = async (id: string) => {
    if (confirm("Kya aap sach me is review ko delete karna chahte hain bhai?")) {
      try {
        await deleteDoc(doc(db, "reviews", id));
        setReviews(reviews.filter(rev => rev.id !== id));
        alert("Review successfully delete ho gaya! 🗑️");
      } catch (error) {
        alert("Delete karne me error aaya.");
      }
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500 font-medium">Customer reviews load ho rahe hain...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Product Reviews</h2>
        <div className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-2 rounded-full border border-teal-100">
          Total Reviews: {reviews.length}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-semibold rounded-tl-xl">Customer</th>
              <th className="p-4 font-semibold">Product Name</th>
              <th className="p-4 font-semibold">Rating</th>
              <th className="p-4 font-semibold">Comment</th>
              <th className="p-4 font-semibold rounded-tr-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-slate-500">
                  Abhi tak kisi product par koi review nahi aaya hai bhai. 🌟
                </td>
              </tr>
            ) : (
              reviews.map((rev) => (
                <tr key={rev.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-800">
                    {rev.customerName || "Anonymous Customer"}
                  </td>
                  <td className="p-4 text-slate-600 font-semibold">
                    <div className="flex items-center gap-1.5">
                      <Package size={16} className="text-slate-400" />
                      {rev.productTitle || "Unknown Product"}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          fill={i < (rev.rating || 0) ? "currentColor" : "none"} 
                          className={i < (rev.rating || 0) ? "text-amber-500" : "text-slate-200"}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="flex items-start gap-2 text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <MessageSquare size={14} className="text-slate-400 shrink-0 mt-0.5" />
                      <p className="line-clamp-2">{rev.comment || "No comment left."}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => handleDeleteReview(rev.id)}
                      className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition-colors border border-red-100"
                      title="Delete Review"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}