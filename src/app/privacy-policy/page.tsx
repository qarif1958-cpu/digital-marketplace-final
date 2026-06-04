"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-600 mb-8 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck className="text-teal-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-800">Privacy Policy</h1>
        </div>

        <p className="text-sm text-slate-400 mb-8">Last Updated: June 2026</p>

        <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">1. Information We Collect</h2>
            <p>We collect essential information when you register an account, place an order, or submit an inquiry. This includes your name, email address, phone/WhatsApp number, and purchase transaction history.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">2. How We Use Your Data</h2>
            <p>Your personal details are safely kept and processed to fulfill your orders, deliver digital access keys or files, provide customer support via WhatsApp, and manage your user account dashboard.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">3. Data Security</h2>
            <p>We implement secure authentication and database controls through Firebase to protect your personal information against unauthorized access, modification, or disclosure. We never sell or share your data with third-party advertisers.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">4. Cookies</h2>
            <p>Our website utilizes local storage and basic cookies to keep you logged in across browser sessions and tabs, preventing the need to re-enter credentials repeatedly.</p>
          </section>
        </div>

      </div>
    </div>
  );
}