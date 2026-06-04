export interface Product {
  id: string;

  title: string;

  slug: string;

  category: string;

  shortDescription: string;

  salePrice: number;

  originalPrice: number;

  rating: number;

  totalReviews: number;

  thumbnail: string;

  tags?: string[];

  featured?: boolean;
}