import ProductCard from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/services/productService";

export default async function FeaturedProducts() {
  const products =
    await getFeaturedProducts();

  return (
    <section className="py-20">

      <div className="container mx-auto px-4">

        <h2 className="text-3xl font-bold mb-8">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {products.map((product: any) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}