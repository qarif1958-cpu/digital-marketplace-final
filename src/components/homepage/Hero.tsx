import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl font-bold leading-tight">
              Templates, Scripts,
              Videos & Custom Services
              — All in One Store
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Website templates, app templates,
              source code, video products,
              thumbnail designs, digital books
              aur custom services — sab ek jagah.
            </p>

            <div className="flex gap-4 mt-8">
              <Link
                href="/categories"
                className="bg-teal-600 hover:bg-teal-700 transition-colors text-white px-6 py-3 rounded-lg font-medium"
              >
                Explore Products
              </Link>

              {/* Fixed WhatsApp Button */}
              <a
                href="https://wa.me/919118797950"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-300 hover:border-green-500 hover:text-green-600 transition-colors px-6 py-3 rounded-lg font-medium"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div>
            <div className="bg-gray-100 rounded-2xl h-[400px] flex items-center justify-center text-gray-500">
              Product Showcase Area
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}