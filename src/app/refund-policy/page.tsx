"use client";

import Link from "next/link";
import { ArrowLeft, Ban } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-600 mb-8 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <Ban className="text-teal-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-800">Refund Policy</h1>
        </div>

        <p className="text-sm text-slate-400 mb-8">Last Updated: June 2026</p>

        <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">No Refund Policy for Digital Goods</h2>
            <p>Due to the nature of digital products (such as downloadable scripts, zip source codes, app templates, and pre-made video packs), all sales on DigitalStore are final. Once an item is purchased and downloaded, it cannot be revoked or returned. Therefore, **we do not offer refunds or exchanges** under any circumstances.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Product Description & Support</h2>
            <p>We request all customers to read the short description, examine the pricing, and verify features before placing an order. If you face any deployment issues, setup glitches, or bugs in the source code, you can reach out to our dedicated support chat via the WhatsApp button provided on the site.</p>
          </section>
        </div>

      </div>
    </div>
  );
}