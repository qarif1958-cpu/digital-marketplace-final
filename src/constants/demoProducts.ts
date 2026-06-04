import { Product } from "@/types/product";

export const demoProducts: Product[] = [
  {
    id: "1",
    title: "Grocery Delivery App",
    slug: "grocery-delivery-app",
    category: "App Templates",
    shortDescription:
      "Flutter customer app + admin panel",

    salePrice: 1999,
    originalPrice: 3999,

    rating: 4.8,
    totalReviews: 24,

    thumbnail:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4",

    featured: true,
  },

  {
    id: "2",
    title: "Business Website Template",
    slug: "business-website-template",
    category: "Website Templates",
    shortDescription:
      "Modern responsive business website",

    salePrice: 999,
    originalPrice: 2499,

    rating: 4.9,
    totalReviews: 18,

    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f",

    featured: true,
  },

  {
    id: "3",
    title: "Admin Dashboard",
    slug: "admin-dashboard",
    category: "Source Code",
    shortDescription:
      "Full admin dashboard source code",

    salePrice: 2499,
    originalPrice: 4999,

    rating: 4.7,
    totalReviews: 31,

    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",

    featured: true,
  },
];