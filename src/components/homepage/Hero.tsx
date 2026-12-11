"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const reelSlides = [
  {
    tag: "FINANCE & WEALTH",
    title: "Smart Money & System Business",
    subtitle: "Practical financial guides, calculators & passive income blueprints",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    bars: [45, 65, 55, 80, 72, 95],
  },
  {
    tag: "SHARE MARKET & CRYPTO",
    title: "Market Psychology & Strategies",
    subtitle: "Clean chart breakdowns, risk management & real market case studies",
    gradient: "from-blue-600 via-indigo-600 to-violet-600",
    bars: [35, 50, 70, 60, 88, 92],
  },
  {
    tag: "AI TOOLS & DIGITAL ASSETS",
    title: "Templates, Scripts & Automation",
    subtitle: "Ready-to-use website templates, scripts, videos & custom services",
    gradient: "from-teal-500 via-emerald-600 to-green-600",
    bars: [60, 75, 68, 85, 90, 100],
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % reelSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const current = reelSlides[activeSlide];

  return (
    <section className="bg-white py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side: Arif Findesk Brand Copy */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              ARIF FINDESK • LEARN • GROW • SUCCEED
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900">
              Templates, Scripts, <br />
              <span className="text-teal-600">Videos & Custom Services</span> <br />
              — All in One Store
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Finance, Share Market, AI Tools, website templates, source code,
              video assets aur custom services — sab ek hi trusted brand par.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/products"
                className="bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200 transition-all text-white px-8 py-3.5 rounded-xl font-semibold"
              >
                Explore Products
              </Link>

              <a
                href="https://wa.me/919118797950"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-slate-200 hover:border-green-500 hover:text-green-600 transition-all px-8 py-3.5 rounded-xl font-semibold text-slate-700 bg-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side: 3D Auto-Play Animated Showcase Video Card */}
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] bg-gradient-to-tr from-teal-100 via-emerald-50 to-blue-100 rounded-full blur-3xl -z-10" />

            <div className="relative mx-auto max-w-lg pb-8">
              {/* 3D Video Frame */}
              <div className="relative rounded-3xl bg-slate-950 p-3 shadow-2xl border border-slate-800 transform hover:-translate-y-1 hover:scale-[1.01] transition-all duration-500">

                {/* Top Browser/Player Bar */}
                <div className="flex items-center justify-between px-3 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    ARIF FINDESK SHOWCASE
                  </div>
                </div>

                {/* Animated Auto-Playing Stage */}
                <div className={`relative rounded-2xl bg-gradient-to-br ${current.gradient} p-6 sm:p-8 text-white min-h-[300px] flex flex-col justify-between overflow-hidden transition-all duration-700`}>
                  {/* Ambient Animated Circles */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/15 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute -bottom-12 -left-10 w-44 h-44 bg-black/20 rounded-full blur-2xl" />

                  <div className="relative z-10">
                    <span className="inline-block bg-black/25 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider mb-4">
                      {current.tag}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug mb-2">
                      {current.title}
                    </h2>
                    <p className="text-white/90 text-sm leading-relaxed max-w-sm">
                      {current.subtitle}
                    </p>
                  </div>

                  {/* Animated Motion Bars (Live Chart Effect) */}
                  <div className="relative z-10 mt-6 flex items-end justify-between gap-2 h-20 bg-black/20 backdrop-blur-sm rounded-xl p-3 border border-white/15">
                    <div className="flex items-end gap-2 h-full flex-1">
                      {current.bars.map((height, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${height}%` }}
                          className="flex-1 bg-white/85 rounded-t-md transition-all duration-700"
                        />
                      ))}
                    </div>
                    <div className="pl-3 text-right">
                      <p className="text-[10px] uppercase text-white/75 font-semibold">Growth</p>
                      <p className="text-lg font-extrabold">+100%</p>
                    </div>
                  </div>
                </div>

                {/* Slide Indicator Dots */}
                <div className="flex items-center justify-center gap-2 pt-3 pb-1">
                  {reelSlides.map((slide, idx) => (
                    <button
                      key={slide.tag}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={slide.tag}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === idx
                          ? "w-8 bg-emerald-400"
                          : "w-2 bg-slate-600 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Clickable Ready to Download Button */}
              <Link
                href="/products"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-slate-900 hover:bg-teal-600 text-white px-7 py-3 rounded-full font-semibold shadow-xl border border-slate-700 hover:border-teal-400 transition-all z-40 animate-bounce flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>🚀 Ready to Download</span>
                <span>→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}