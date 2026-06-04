"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-600 mb-8 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <FileText className="text-teal-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-800">Terms & Conditions</h1>
        </div>

        <p className="text-sm text-slate-400 mb-8">Last Updated: June 2026</p>

        <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">1. Acceptance of Terms</h2>
            <p>By accessing and using DigitalStore, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our website or purchase our digital products.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">2. Digital Products & License</h2>
            <p>All website templates, application source codes, scripts, and graphics sold on DigitalStore are digital assets. Upon purchase, you are granted a non-exclusive, non-transferable license to use the product for personal or business projects. Reselling, redistributing, or sharing the source files with third parties is strictly prohibited.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">3. User Accounts</h2>
            <p>When you create an account on our platform, you must provide accurate and complete information. You are entirely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">4. Custom Services</h2>
            <p>For custom development projects requested via our Custom Services page, timelines, milestones, and specific deliverables will be mutually agreed upon via WhatsApp/Email before the project begins. Any changes to the project scope after work has commenced may incur additional charges.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">5. Limitation of Liability</h2>
            <p>DigitalStore shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our products, including but not limited to server failures, coding errors, or compatibility issues with future software updates.</p>
          </section>
        </div>

      </div>
    </div>
  );
}