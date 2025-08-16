export interface ProductVariation {
  id: string;
  size?: string;
  color?: string;
  price: number;
  stock: number;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: string;
  images: string[];
  variations: ProductVariation[];
  featured: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  productId: string;
  variationId: string;
  quantity: number;
  product: Product;
  variation: ProductVariation;
}