import { notFound } from "next/navigation";
import { getProductById } from "@/services/productService";
// 🚀 NAYA JADOO: Apna banaya hua Add to Cart button yahan import kiya hai
import AddToCartButton from "@/components/products/AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const resolvedParams = await params;
  const id = resolvedParams.slug; 

  // Firebase se asli product ka data lana
  const product = await getProductById(id) as any;

  // Agar product nahi mila, toh automatic 404 page dikhayega
  if (!product) {
    notFound();
  }

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        
        {/* Image */}
        <div className="bg-white border rounded-2xl p-4 shadow-sm">
          <img
            src={product.thumbnail || "https://via.placeholder.com/600x400?text=No+Image"}
            alt={product.title}
            className="w-full rounded-xl object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-teal-600 font-semibold mb-3">
            {product.category}
          </p>

          <h1 className="text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-4xl font-bold text-teal-600">
              ₹{product.salePrice}
            </span>
            {product.originalPrice && (
              <span className="line-through text-gray-400 text-xl ml-3">
                ₹{product.originalPrice}
              </span>
            )}
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold ml-4">
              Sale
            </span>
          </div>

          {/* 🚀 BUTTONS CONTAINER: Dono button ek sath mast set kar diye */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            
            {/* 🛒 Apna Add to Cart button */}
            <AddToCartButton product={product} />

            {/* 💬 WhatsApp button */}
            <a
              href={`https://wa.me/919118797950?text=Hi%20I%20am%20interested%20in%20${encodeURIComponent(
                product.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 transition-colors text-white px-8 py-4 rounded-xl font-bold text-lg shadow-sm hover:shadow-md hover:-translate-y-1 w-full sm:w-auto"
            >
              Chat on WhatsApp
            </a>
            
          </div>
        </div>

      </div>
    </section>
  );
}