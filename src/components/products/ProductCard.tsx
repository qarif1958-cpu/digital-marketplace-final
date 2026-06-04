import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const discount =
    Math.round(
      ((product.originalPrice -
        product.salePrice) /
        product.originalPrice) *
        100
    );

  return (
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-56 object-cover"
        />

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded font-medium">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm text-teal-600 font-medium mb-2">
          {product.category}
        </p>

        <h3 className="font-semibold text-lg line-clamp-1">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
          <span className="text-sm font-medium">
            {product.rating}
          </span>
          <span className="text-gray-500 text-sm">
            ({product.totalReviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-center gap-3">
          <span className="text-xl font-bold text-teal-600">
            ₹{product.salePrice}
          </span>
          <span className="line-through text-gray-400">
            ₹{product.originalPrice}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          {/* 🚀 YAHAN CHANGE KIYA HAI: slug ki jagah id kar diya hai */}
          <Link
            href={`/product/${product.id}`}
            className="text-center bg-teal-600 hover:bg-teal-700 transition-colors text-white py-2 rounded-lg font-medium"
          >
            View Details
          </Link>

          {/* Fixed WhatsApp Button with Dynamic Text & New Tab */}
          <a
            href={`https://wa.me/919118797950?text=Hi%20I%20am%20interested%20in%20${encodeURIComponent(
              product.title
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center border border-gray-300 hover:border-green-500 hover:text-green-600 transition-colors py-2 rounded-lg font-medium"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}