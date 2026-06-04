import Hero from "@/components/homepage/Hero";
import Categories from "@/components/homepage/Categories";
import FeaturedProducts from "@/components/homepage/FeaturedProducts";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import ContactCTA from "@/components/homepage/ContactCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen">

      <Hero />

      <Categories />

      <FeaturedProducts />

      <WhyChooseUs />

      <ContactCTA />

    </main>
  );
}