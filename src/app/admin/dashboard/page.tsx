"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { DollarSign, ShoppingBag, Users, Package, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0, products: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Products ki ginti
        const productsSnap = await getDocs(collection(db, "products"));
        const productsCount = productsSnap.size;

        // 2. Customers ki ginti
        const customersSnap = await getDocs(collection(db, "customers"));
        const customersCount = customersSnap.size;

        // 3. Orders ki ginti aur Total Kamai (Revenue)
        const ordersQ = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        const ordersSnap = await getDocs(ordersQ);
        
        let totalRevenue = 0;
        const ordersList: any[] = [];
        
        ordersSnap.forEach((doc) => {
          const data = doc.data();
          // Total amount ko add karte jao
          totalRevenue += Number(data.totalAmount || 0);
          ordersList.push({ id: doc.id, ...data });
        });

        // Saare stats state me save karo
        setStats({
          revenue: totalRevenue,
          orders: ordersList.length,
          customers: customersCount,
          products: productsCount
        });

        // Sirf aakhri 5 orders nikal lo table me dikhane ke liye
        setRecentOrders(ordersList.slice(0, 5));
      } catch (error) {
        console.error("Dashboard data load error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-teal-600">
        <Loader2 className="animate-spin mb-4" size={40} />
        <p className="text-slate-500 font-medium">Boss ka Dashboard load ho raha hai...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-bold text-slate-800">Overview Dashboard</h2>
        <p className="text-sm text-slate-500 font-medium bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100">
          Live Data Sync Active 🟢
        </p>
      </div>

      {/* 📊 STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Revenue Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DollarSign size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-bold tracking-wider mb-1">TOTAL EARNING</p>
            <h3 className="text-2xl font-black text-slate-800">₹{stats.revenue.toLocaleString('en-IN')}</h3>
          </div>
        </div>

        {/* Orders Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <ShoppingBag size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-bold tracking-wider mb-1">TOTAL ORDERS</p>
            <h3 className="text-2xl font-black text-slate-800">{stats.orders}</h3>
          </div>
        </div>

        {/* Customers Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-bold tracking-wider mb-1">CUSTOMERS</p>
            <h3 className="text-2xl font-black text-slate-800">{stats.customers}</h3>
          </div>
        </div>

        {/* Products Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
            <Package size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-bold tracking-wider mb-1">PRODUCTS</p>
            <h3 className="text-2xl font-black text-slate-800">{stats.products}</h3>
          </div>
        </div>

      </div>

      {/* 🛒 RECENT ORDERS TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 mt-8 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Orders</h3>
          <Link href="/admin/orders" className="text-sm font-bold text-teal-600 flex items-center gap-1 hover:text-teal-700 transition-colors">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4 font-semibold">Order ID</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Amount</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Abhi tak koi order nahi aaya hai.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-700">#{order.id.slice(-6).toUpperCase()}</td>
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{order.customerDetails?.name || 'Unknown'}</p>
                      <p className="text-xs text-slate-500">{order.customerDetails?.email}</p>
                    </td>
                    <td className="p-4 text-slate-600 font-medium">
                      {order.createdAt?.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                    <td className="p-4 font-black text-teal-600">₹{order.totalAmount}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {order.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}