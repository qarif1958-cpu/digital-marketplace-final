"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy, updateDoc, doc } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { CheckCircle, Clock } from "lucide-react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🚀 Page khulte hi Firestore se orders mangwayega
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // Sabse naye orders sabse upar dikhane ke liye query
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      
      const ordersList = snapshot.docs.map(docItem => ({
        id: docItem.id,
        ...docItem.data()
      }));
      
      setOrders(ordersList);
    } catch (error) {
      console.error("Orders laane me error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Order ka status (Pending -> Completed) badalne ka function
  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status: newStatus });
      
      // UI me turant update dikhane ke liye
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      console.error("Status update me error:", error);
      alert("Status update nahi hua bhai.");
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-medium">Live Orders load ho rahe hain...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Customer Orders</h2>
        <div className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-2 rounded-full border border-teal-100">
          Total Orders: {orders.length}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
              <th className="p-4 font-semibold rounded-tl-xl">Order ID & Date</th>
              <th className="p-4 font-semibold">Customer Details</th>
              <th className="p-4 font-semibold">Products</th>
              <th className="p-4 font-semibold">Amount</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold rounded-tr-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-slate-500">
                  Abhi tak koi order nahi aaya hai bhai. Market me thoda promotion karo! 🚀
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  
                  {/* Order ID aur Date */}
                  <td className="p-4">
                    <p className="font-mono text-sm text-slate-700 font-bold bg-slate-100 inline-block px-2 py-1 rounded" title={order.id}>
                      #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 font-medium">
                      {order.createdAt?.toDate().toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </p>
                  </td>

                  {/* Customer ki details (WhatsApp link ke sath) */}
                  <td className="p-4">
                    <p className="font-bold text-slate-800 text-sm">{order.customerDetails?.name}</p>
                    <a 
                      href={`https://wa.me/${order.customerDetails?.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-green-600 hover:text-green-700 font-bold mt-1 inline-block bg-green-50 px-2 py-1 rounded"
                    >
                      💬 {order.customerDetails?.whatsapp}
                    </a>
                    {order.customerDetails?.email && (
                      <p className="text-xs text-slate-500 mt-1">{order.customerDetails?.email}</p>
                    )}
                  </td>

                  {/* Products jo kharide */}
                  <td className="p-4">
                    <p className="text-sm font-bold text-teal-600 mb-1">{order.items?.length || 0} items</p>
                    <div className="text-xs text-slate-600 space-y-1 max-w-[200px]">
                      {order.items?.map((item: any, index: number) => (
                        <p key={index} className="truncate">• {item.title} (x{item.quantity})</p>
                      ))}
                    </div>
                  </td>

                  {/* Total Amount */}
                  <td className="p-4">
                    <p className="font-bold text-lg text-slate-800">₹{order.totalAmount}</p>
                  </td>

                  {/* Status Badge */}
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                      order.status === 'completed' 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-amber-100 text-amber-700 border border-amber-200'
                    }`}>
                      {order.status === 'completed' ? <CheckCircle size={14} /> : <Clock size={14} />}
                      {order.status === 'completed' ? 'Completed' : 'Pending'}
                    </span>
                  </td>

                  {/* Action Dropdown (Status Update) */}
                  <td className="p-4">
                    <select 
                      value={order.status || 'pending'}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="bg-white border border-slate-300 text-sm font-medium rounded-lg px-3 py-2 outline-none focus:border-teal-500 cursor-pointer shadow-sm hover:border-teal-400 transition-colors"
                    >
                      <option value="pending">Mark Pending</option>
                      <option value="completed">Mark Completed</option>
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