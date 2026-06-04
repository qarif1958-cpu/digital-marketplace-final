"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy, updateDoc, doc } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { MessageSquare, Mail, Phone, Clock, CheckCircle } from "lucide-react";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInquiries(list);
      } catch (error) {
        console.error("Inquiries fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "inquiries", id), { status: newStatus });
      setInquiries(inquiries.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq));
    } catch (error) {
      alert("Status update fail ho gaya bhai.");
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500 font-medium">Inquiries load ho rahi hain...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Customer Inquiries</h2>
        <div className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-2 rounded-full border border-teal-100">
          Total Requests: {inquiries.length}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-semibold rounded-tl-xl">Client Details</th>
              <th className="p-4 font-semibold">Service Requested</th>
              <th className="p-4 font-semibold">Message</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold rounded-tr-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-slate-500">
                  Abhi tak koi inquiry nahi aayi hai bhai. 🚀
                </td>
              </tr>
            ) : (
              inquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-slate-800">{inq.name}</p>
                    <a href={`https://wa.me/${inq.phone}`} target="_blank" rel="noopener noreferrer" className="text-xs text-green-600 font-bold flex items-center gap-1 mt-1 hover:underline">
                      <Phone size={12} /> {inq.phone}
                    </a>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Mail size={12} /> {inq.email}</p>
                  </td>
                  <td className="p-4">
                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold border border-indigo-100">
                      {inq.service}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-2 font-medium">
                      {inq.createdAt?.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <MessageSquare size={16} className="text-slate-400 shrink-0 mt-0.5" />
                      <p className="line-clamp-3">{inq.message}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                      inq.status === 'contacted' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inq.status === 'contacted' ? <CheckCircle size={14} /> : <Clock size={14} />}
                      {inq.status === 'contacted' ? 'Contacted' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={inq.status || 'pending'}
                      onChange={(e) => handleStatusUpdate(inq.id, e.target.value)}
                      className="bg-white border border-slate-300 text-xs font-bold rounded-lg px-2 py-1.5 outline-none cursor-pointer hover:border-teal-400 transition-colors"
                    >
                      <option value="pending">Mark Pending</option>
                      <option value="contacted">Mark Contacted</option>
                    </select>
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