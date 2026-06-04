"use client";

import { useState } from "react";
import { auth } from "@/firebase/auth";
// 🚀 FIX: setPersistence aur browserLocalPersistence yahan import kiya
import { signInWithEmailAndPassword, setPersistence, browserLocalPersistence } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail, ShieldAlert } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🚀 SABSE BADA FIX: Admin login ko bhi sakht order diya ki session yaad rakho
      await setPersistence(auth, browserLocalPersistence);
      
      await signInWithEmailAndPassword(auth, email, password);
      // Login hote hi Dashboard me bhejna hai
      router.push("/admin/dashboard"); 
    } catch (error: any) {
      console.error("Admin Auth Error:", error);
      alert("Arey bhai! Galat email ya password. Yahan sirf Boss allowed hai! 🛑");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700">
        
        {/* VIP Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center border border-rose-500/20 shadow-inner">
            <ShieldAlert size={40} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white text-center mb-2">Admin Portal</h2>
        <p className="text-slate-400 text-sm text-center mb-8 font-medium tracking-wide uppercase">
          Authorized Personnel Only
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-500" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@digitalstore.com"
                className="w-full bg-slate-900 border border-slate-700 text-white pl-11 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Secret Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-slate-500" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700 text-white pl-11 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-600/20 transition-all flex items-center justify-center gap-2 disabled:bg-slate-700 mt-4 text-sm uppercase tracking-wider"
          >
            {loading ? <><Loader2 className="animate-spin" size={18} /> Verifying...</> : "Secure Login"}
          </button>
        </form>

      </div>
    </div>
  );
}