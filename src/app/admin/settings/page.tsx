"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/firebase/firestore";
import { Settings, Save, Loader2, Phone, Mail, Globe } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "DigitalStore",
    supportEmail: "arif@example.com",
    whatsappNumber: "919118797950",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, "settings", "siteConfig");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setSettings(docSnap.data() as any);
        }
      } catch (error) {
        console.error("Settings load error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, "settings", "siteConfig"), settings);
      alert("Settings successfully save ho gayi hain bhai! ⚙️🎉");
    } catch (error) {
      alert("Save karne me error aaya.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500 font-medium">Global settings load ho rahi hain...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Settings className="text-teal-600" size={26} /> Global Site Settings
      </h2>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Website Name</label>
          <div className="relative">
            <Globe className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input 
              type="text" 
              required
              value={settings.siteName}
              onChange={(e) => setSettings({...settings, siteName: e.target.value})}
              className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50 font-medium text-sm text-slate-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Support Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input 
              type="email" 
              required
              value={settings.supportEmail}
              onChange={(e) => setSettings({...settings, supportEmail: e.target.value})}
              className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50 font-medium text-sm text-slate-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">WhatsApp Contact Number (With Country Code)</label>
          <div className="relative">
            <Phone className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input 
              type="text" 
              required
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({...settings, whatsappNumber: e.target.value})}
              className="w-full border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:border-teal-600 outline-none bg-slate-50 font-medium text-sm text-slate-800"
              placeholder="Ex: 919118797950"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5 font-medium px-1">
            Dhyan rahe bhai, number ke aage bina '+' ke country code (jaise India ke liye 91) lagana zaroori hai.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
        >
          {saving ? <><Loader2 className="animate-spin" size={16} /> Saving...</> : <><Save size={16} /> Save Configurations</>}
        </button>
      </form>
    </div>
  );
}