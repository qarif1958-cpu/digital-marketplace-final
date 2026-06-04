"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { User, Mail, Calendar, ShieldCheck } from "lucide-react";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const q = query(collection(db, "customers"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const customersList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCustomers(customersList);
      } catch (error) {
        console.error("Customers lane me error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-medium">Customer database load ho raha hai...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Customer Database</h2>
        <div className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-2 rounded-full border border-teal-100">
          Total Customers: {customers.length}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-semibold rounded-tl-xl">Customer Name</th>
              <th className="p-4 font-semibold">Email Address</th>
              <th className="p-4 font-semibold">Joined Date</th>
              <th className="p-4 font-semibold rounded-tr-xl">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-slate-500">
                  Abhi tak kisi ne sign up nahi kiya hai bhai. 🚀
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                      {customer.name ? customer.name[0].toUpperCase() : <User size={18} />}
                    </div>
                    <span className="font-bold text-slate-800">{customer.name || "Unknown User"}</span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-slate-400" /> {customer.email}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-slate-400" />
                      {customer.createdAt?.toDate ? customer.createdAt.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : "New"}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                      <ShieldCheck size={14} /> {customer.role === 'admin' ? 'Admin' : 'Customer'}
                    </span>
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