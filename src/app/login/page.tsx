"use client";

import { useState, useEffect } from "react";
import { auth } from "@/firebase/auth";
import { db } from "@/firebase/firestore";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, onAuthStateChanged, setPersistence, browserLocalPersistence } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail, User, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // 🚀 FIX: Login hote hi seedha Home Page par jayega, Account page par nahi
      if (user) router.push("/");
    });
    return () => unsubscribe();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await setPersistence(auth, browserLocalPersistence);

      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        if (user) {
          await updateProfile(user, { displayName: name });
          await setDoc(doc(db, "customers", user.uid), {
            uid: user.uid,
            name: name,
            email: email,
            role: "customer",
            createdAt: serverTimestamp(),
          });
        }
        alert("Account successfully ban gaya bhai! 🎉");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Makkhan ki tarah Login ho gaye bhai! 🔓");
      }
      
      // 🚀 FIX: Form submit hone ke baad bhi Home Page par bhejo
      router.push("/");
    } catch (error: any) {
      console.error("Auth Error:", error);
      alert("Kuch gadbad hui bhai! Email ya Password sahi se check karo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-600 mb-6 transition-colors font-medium">
          <ArrowLeft size={16} /> Home par jao
        </Link>

        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          {isSignUp ? "Naya Account Banayein" : "Welcome Back!"}
        </h2>
        <p className="text-slate-500 text-sm mb-8">
          {isSignUp ? "DigitalStore par shopping karne ke liye register karein." : "Apne account me login karein."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Poora Naam</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Mohammad Arif"
                  className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 bg-slate-50 text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arif@example.com"
                className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 bg-slate-50 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:border-teal-600 bg-slate-50 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 mt-2 text-sm"
          >
            {loading ? <><Loader2 className="animate-spin" size={18} /> Wait karo bhai...</> : (isSignUp ? "Sign Up (Account Banayein)" : "Login Karein")}
          </button>
        </form>

        <div className="border-t mt-8 pt-4 text-center">
          <button onClick={() => setIsSignUp(!isSignUp)} className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors">
            {isSignUp ? "Pehle se account hai? Login karein" : "Naya account chahiye? Sign Up karein"}
          </button>
        </div>

      </div>
    </div>
  );
}