import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side: Text and Buttons */}
          <div className="relative z-10">
            <h1 className="text-5xl font-extrabold leading-tight text-slate-900">
              Templates, Scripts, <br />
              <span className="text-teal-600">Videos & Custom Services</span> <br />
              — All in One Store
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Website templates, app templates, source code, video products, 
              thumbnail designs, digital books aur custom services — sab ek jagah.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/categories"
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

          {/* Right Side: Awesome Showcase Area */}
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-100 to-emerald-50 rounded-full blur-3xl -z-10"></div>
            
            <div className="relative h-[450px] w-full flex items-center justify-center">
              
              {/* Floating Element 1 - App Template */}
              <div className="absolute top-10 left-4 w-48 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 transform -rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
                <div className="w-full h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl mb-3"></div>
                <div className="h-3 w-3/4 bg-slate-200 rounded mb-2"></div>
                <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
              </div>

              {/* Floating Element 2 - Web Template (Main) */}
              <div className="absolute z-30 w-64 bg-white p-5 rounded-2xl shadow-2xl border border-slate-100 transform hover:-translate-y-2 transition-transform duration-500">
                <div className="w-full h-32 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-xl mb-4 flex items-center justify-center text-white font-bold text-xl shadow-inner">
                  Digital Assets
                </div>
                <div className="h-4 w-5/6 bg-slate-200 rounded mb-3"></div>
                <div className="h-3 w-full bg-slate-100 rounded mb-2"></div>
                <div className="h-3 w-2/3 bg-slate-100 rounded"></div>
              </div>

              {/* Floating Element 3 - Video/Scripts */}
              <div className="absolute bottom-10 right-4 w-48 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 transform rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
                <div className="w-full h-24 bg-gradient-to-bl from-orange-400 to-pink-500 rounded-xl mb-3 flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center pl-1">
                    <div className="w-0 h-0 border-t-4 border-t-transparent border-l-6 border-l-pink-500 border-b-4 border-b-transparent"></div>
                  </div>
                </div>
                <div className="h-3 w-4/5 bg-slate-200 rounded mb-2"></div>
                <div className="h-3 w-3/5 bg-slate-200 rounded"></div>
              </div>

              {/* Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-2 rounded-full font-medium shadow-lg z-40 animate-bounce">
                🚀 Ready to Download
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}