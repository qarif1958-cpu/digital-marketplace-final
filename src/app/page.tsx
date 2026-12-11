import Hero from "@/components/homepage/Hero";
import Categories from "@/components/homepage/Categories";
import FeaturedProducts from "@/components/homepage/FeaturedProducts";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import ContactCTA from "@/components/homepage/ContactCTA";

const channelServices = [
  { name: "Finance", icon: "📈", desc: "Money & Wealth Systems" },
  { name: "Share Market", icon: "📊", desc: "Stocks & Chart Insights" },
  { name: "Crypto", icon: "🪙", desc: "Trading Psychology" },
  { name: "AI Tools", icon: "🤖", desc: "Smart Automation" },
  { name: "Business Ideas", icon: "💡", desc: "Real Case Studies" },
];

const youtubeVideos = [
  {
    id: "U55C2xvBasc",
    title: "नौकरी नहीं, ये 8 System बनाओ: बिना काम किए पैसा आएगा!",
  },
  {
    id: "-RP8TS_7ARM",
    title: "Dark Reality Of Quick Commerce — What is the truth about Blinkit?",
  },
  {
    id: "VVlSK5zWJug",
    title: "Business Minds जो आपका दिमाग हिला देगा",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">

      <Hero />

      <Categories />

      <FeaturedProducts />

      {/* Arif Findesk HD 3D Showcase Banner & YouTube Videos */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">

          {/* Ultra-HD 3D Channel Showcase Card (Zero Blur) */}
          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden mb-12">

            {/* 3D Animated Banner Top */}
            <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-10 sm:px-10 sm:py-12 overflow-hidden">
              {/* Glowing Background Effects */}
              <div className="absolute -top-20 -left-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-24 -right-16 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl animate-pulse" />

              <div className="relative z-10 text-center max-w-4xl mx-auto">
                {/* Crisp HD AF Brand Emblem */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 font-black text-3xl shadow-lg shadow-emerald-500/30 mb-4 transform hover:rotate-6 transition-transform duration-300">
                  AF
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  ARIF <span className="text-emerald-400">FINDESK</span>
                </h2>

                <p className="mt-2 text-xs sm:text-sm font-semibold tracking-[0.3em] text-slate-300 uppercase">
                  Learn • Grow • Succeed
                </p>

                {/* 3D Interactive Service Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-8">
                  {channelServices.map((service) => (
                    <div
                      key={service.name}
                      className="group bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 hover:border-emerald-400/60 rounded-2xl p-4 text-center transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                      <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <h3 className="font-bold text-white text-sm">
                        {service.name}
                      </h3>
                      <p className="text-[11px] text-slate-300 mt-1">
                        {service.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Channel Profile + Follow Buttons Bar */}
            <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 bg-white">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.jpg.jpg"
                  alt="Arif Findesk"
                  className="w-16 h-16 rounded-full object-cover border-2 border-green-500 shadow"
                />
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Arif <span className="text-green-600">Findesk</span> Official
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Finance • Share Market • Crypto • AI Tools • Business Ideas
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://www.youtube.com/@Ariffindesk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  Subscribe
                </a>

                <a
                  href="https://www.instagram.com/mohammadaarifq001122/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  Instagram
                </a>

                <a
                  href="https://www.facebook.com/mohammaddaariff01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Videos Grid */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">
              Latest Videos on YouTube
            </h3>
            <a
              href="https://www.youtube.com/@Ariffindesk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:text-red-700 font-semibold text-sm"
            >
              View All Videos →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {youtubeVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-slate-900 line-clamp-2 text-sm mb-2">
                    {video.title}
                  </h4>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Watch on YouTube →
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <WhyChooseUs />

      <ContactCTA />

    </main>
  );
}