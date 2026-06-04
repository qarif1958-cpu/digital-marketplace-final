"use client";

import { useState } from "react";
import { db } from "@/firebase/firestore";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Code, Smartphone, Layout, Settings, Loader2, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "Website Development", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = [
    { icon: <Layout size={32} />, title: "Website Development", desc: "Business, E-commerce aur Portfolio websites ekdum fast aur responsive." },
    { icon: <Smartphone size={32} />, title: "App Development", desc: "Android aur iOS ke liye Flutter me high-quality mobile applications." },
    { icon: <Settings size={32} />, title: "Admin Panel Development", desc: "Tumhare business ko manage karne ke liye powerful custom dashboard." },
    { icon: <Code size={32} />, title: "Custom Software", desc: "Badi companies ke liye custom software solutions aur API integration." }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 🚀 Firebase ke "inquiries" collection me data save karna
      await addDoc(collection(db, "inquiries"), {
        ...formData,
        status: "pending",
        createdAt: serverTimestamp()
      });
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", service: "Website Development", message: "" });
    } catch (error) {
      console.error("Inquiry save error:", error);
      alert("Message bhejne me error aaya bhai. Dobara try karo!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Custom Services</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Hum sirf templates nahi bechte, balki tumhare business ke liye ekdum nayi aur custom digital solutions bhi banate hain.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Services List */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Hum Kya Banate Hain?</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {services.map((srv, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                  <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4">
                    {srv.icon}
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">{srv.title}</h3>
                  <p className="text-sm text-slate-500">{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-400 to-teal-600"></div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Project ke liye Quote Mangein</h2>
            
            {success ? (
              <div className="text-center py-12">
                <CheckCircle2 size={60} className="mx-auto text-green-500 mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Message Sent! 🎉</h3>
                <p className="text-slate-500 mb-6">Tumhari inquiry humare paas aa gayi hai. Hum jald hi WhatsApp ya Email par contact karenge.</p>
                <button onClick={() => setSuccess(false)} className="bg-slate-100 text-slate-700 font-medium px-6 py-2.5 rounded-lg hover:bg-slate-200 transition-colors">
                  Aur kuch puchna hai?
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Naam *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50" placeholder="Aapka Naam" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone / WhatsApp *</label>
                    <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50" placeholder="Mobile No." />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50" placeholder="Email id" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Kya Banwana Hai? *</label>
                  <select value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50 cursor-pointer">
                    <option>Website Development</option>
                    <option>App Development</option>
                    <option>Admin Panel Development</option>
                    <option>UI/UX Design</option>
                    <option>Custom Software</option>
                    <option>Other / Koi aur kaam</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Project ki Details *</label>
                  <textarea required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={4} className="w-full border border-slate-200 px-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50 resize-none" placeholder="Apne project ke baare me thoda batayein..."></textarea>
                </div>

                <button type="submit" disabled={loading} className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2">
                  {loading ? <><Loader2 className="animate-spin" size={20} /> Sending...</> : "Send Request"}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}