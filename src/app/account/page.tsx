"use client";

import { useState, useEffect } from "react";
import { auth } from "@/firebase/auth";
import { db } from "@/firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { LogOut, ShoppingBag, User, ShieldCheck, FileText, ChevronRight, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("orders"); // Tabs: 'orders', 'profile', 'legal'
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchUserOrders(currentUser.email);
      } else {
        router.push("/login");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const fetchUserOrders = async (email: string | null) => {
    if (!email) return;
    try {
      const q = query(
        collection(db, "orders"),
        where("customerDetails.email", "==", email),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      const userOrders = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(userOrders);
    } catch (error) {
      console.error("User orders lane me error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (confirm("Kya aap sach me logout karna chahte hain?")) {
      await signOut(auth);
      router.push("/");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-slate-500 font-medium">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mr-3"></div>
        Profile load ho rahi hai...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-slate-800 mb-8">My Account</h1>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* 📱 SIDEBAR NAVIGATION */}
          <div className="w-full md:w-72 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden sticky top-24">
            
            {/* User Mini Profile */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-xl mb-3 shadow-sm">
                {user?.displayName ? user.displayName[0].toUpperCase() : <User size={24} />}
              </div>
              <h2 className="font-bold text-slate-800 line-clamp-1">{user?.displayName || "Customer"}</h2>
              <p className="text-xs text-slate-500 font-medium line-clamp-1">{user?.email}</p>
            </div>

            {/* Menu Links */}
            <div className="p-3 space-y-1">
              <button 
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors font-medium text-sm ${activeTab === "orders" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <span className="flex items-center gap-3"><ShoppingBag size={18} /> My Orders</span>
                <ChevronRight size={16} className={activeTab === "orders" ? "text-teal-600" : "text-slate-400"} />
              </button>

              <button 
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors font-medium text-sm ${activeTab === "profile" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <span className="flex items-center gap-3"><User size={18} /> Profile Details</span>
                <ChevronRight size={16} className={activeTab === "profile" ? "text-teal-600" : "text-slate-400"} />
              </button>

              <button 
                onClick={() => setActiveTab("legal")}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors font-medium text-sm ${activeTab === "legal" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <span className="flex items-center gap-3"><ShieldCheck size={18} /> Legal & Privacy</span>
                <ChevronRight size={16} className={activeTab === "legal" ? "text-teal-600" : "text-slate-400"} />
              </button>
            </div>

            {/* Logout Button */}
            <div className="p-3 border-t border-slate-100 mt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium text-sm"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>


          {/* 🖥️ MAIN CONTENT AREA */}
          <div className="flex-1 w-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 min-h-[500px]">
            
            {/* --- TAB: ORDERS --- */}
            {activeTab === "orders" && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Orders</h2>
                {orders.length === 0 ? (
                  <div className="text-center py-16 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
                    <ShoppingBag size={48} className="mx-auto text-slate-300 mb-4" />
                    <p className="text-slate-600 font-semibold mb-2">Koi order nahi mila</p>
                    <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">Tumne jis email se abhi login kiya hai, us par koi order nahi hai. Naya order place karo!</p>
                    <Link href="/" className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors text-sm">
                      Shopping Shuru Karein
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-slate-200 rounded-xl p-5 hover:border-teal-200 transition-colors">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4 mb-4">
                          <div>
                            <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">ORDER ID</p>
                            <p className="font-mono text-sm font-bold text-slate-800">#{order.id}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">DATE</p>
                              <p className="text-sm text-slate-700 font-semibold">
                                {order.createdAt?.toDate().toLocaleDateString('en-IN', {
                                  day: 'numeric', month: 'short', year: 'numeric'
                                })}
                              </p>
                            </div>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                              order.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                            }`}>
                              {order.status === 'completed' ? <CheckCircle size={14} /> : <Clock size={14} />}
                              {order.status === 'completed' ? 'Completed' : 'Pending'}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-3 mb-4">
                          {order.items?.map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between text-sm bg-slate-50 p-3 rounded-lg border border-slate-100">
                              <span className="text-slate-700 font-semibold">• {item.title} <span className="text-xs text-slate-400 ml-2">x{item.quantity}</span></span>
                              <span className="text-slate-800 font-bold">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between items-center pt-2 text-sm">
                          <span className="text-slate-500 font-medium">Total Paid Amount</span>
                          <span className="text-lg text-teal-600 font-black">₹{order.totalAmount}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* --- TAB: PROFILE --- */}
            {activeTab === "profile" && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Profile Details</h2>
                <div className="space-y-6 max-w-md">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wider mb-2">FULL NAME</label>
                    <div className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-slate-700 font-medium">
                      {user?.displayName || "Naam set nahi hai"}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wider mb-2">EMAIL ADDRESS</label>
                    <div className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-slate-700 font-medium">
                      {user?.email}
                    </div>
                  </div>
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-xl">
                    <p className="text-sm text-teal-800 font-medium">
                      Account details update karne ka system hum future me add karenge! Abhi ke liye tumhari email ID verify ho chuki hai.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB: LEGAL --- */}
            {activeTab === "legal" && (
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-6">Legal & Privacy</h2>
                <div className="grid gap-4 max-w-2xl">
                  <Link href="/terms" className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-teal-300 transition-colors group">
                    <div className="flex items-center gap-3 text-slate-700 font-medium group-hover:text-teal-700">
                      <FileText size={20} className="text-slate-400 group-hover:text-teal-600" /> Terms & Conditions
                    </div>
                    <ChevronRight size={18} className="text-slate-400 group-hover:text-teal-600" />
                  </Link>
                  <Link href="/privacy" className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-teal-300 transition-colors group">
                    <div className="flex items-center gap-3 text-slate-700 font-medium group-hover:text-teal-700">
                      <ShieldCheck size={20} className="text-slate-400 group-hover:text-teal-600" /> Privacy Policy
                    </div>
                    <ChevronRight size={18} className="text-slate-400 group-hover:text-teal-600" />
                  </Link>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}