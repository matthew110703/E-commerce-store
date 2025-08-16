import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    basePrice: 299,
    category: 'Electronics',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    featured: true,
    rating: 4.8,
    reviews: 124,
    variations: [
      { id: '1-1', color: 'Black', price: 299, stock: 15 },
      { id: '1-2', color: 'White', price: 299, stock: 8 },
      { id: '1-3', color: 'Silver', price: 319, stock: 12 },
      { id: '1-4', color: 'Rose Gold', price: 339, stock: 5 }
    ]
  },
  {
    id: '2',
    name: 'Designer Cotton T-Shirt',
    description: 'Comfortable and stylish cotton t-shirt made from premium organic cotton. Available in multiple colors and sizes.',
    basePrice: 49,
    category: 'Clothing',
    images: [
      'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    featured: true,
    rating: 4.6,
    reviews: 89,
    variations: [
      { id: '2-1', size: 'S', color: 'Navy', price: 49, stock: 20 },
      { id: '2-2', size: 'M', color: 'Navy', price: 49, stock: 25 },
      { id: '2-3', size: 'L', color: 'Navy', price: 49, stock: 18 },
      { id: '2-4', size: 'S', color: 'White', price: 49, stock: 22 },
      { id: '2-5', size: 'M', color: 'White', price: 49, stock: 30 },
      { id: '2-6', size: 'L', color: 'White', price: 49, stock: 15 },
      { id: '2-7', size: 'S', color: 'Black', price: 49, stock: 16 },
      { id: '2-8', size: 'M', color: 'Black', price: 49, stock: 28 },
      { id: '2-9', size: 'L', color: 'Black', price: 49, stock: 12 }
    ]
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking watch with heart rate monitoring, GPS, and smartphone connectivity. Perfect for active lifestyles.',
    basePrice: 399,
    category: 'Electronics',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1420709/pexels-photo-1420709.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    featured: false,
    rating: 4.7,
    reviews: 156,
    variations: [
      { id: '3-1', size: '42mm', color: 'Black', price: 399, stock: 10 },
      { id: '3-2', size: '46mm', color: 'Black', price: 429, stock: 8 },
      { id: '3-3', size: '42mm', color: 'Silver', price: 399, stock: 12 },
      { id: '3-4', size: '46mm', color: 'Silver', price: 429, stock: 6 },
      { id: '3-5', size: '42mm', color: 'Gold', price: 449, stock: 4 },
      { id: '3-6', size: '46mm', color: 'Gold', price: 479, stock: 3 }
    ]
  },
  {
    id: '4',
    name: 'Leather Business Bag',
    description: 'Professional leather briefcase perfect for business meetings and daily commutes. Crafted from genuine Italian leather.',
    basePrice: 189,
    category: 'Accessories',
    images: [
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2422476/pexels-photo-2422476.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    featured: true,
    rating: 4.9,
    reviews: 67,
    variations: [
      { id: '4-1', color: 'Brown', size: 'Medium', price: 189, stock: 14 },
      { id: '4-2', color: 'Black', size: 'Medium', price: 189, stock: 18 },
      { id: '4-3', color: 'Tan', size: 'Medium', price: 199, stock: 9 },
      { id: '4-4', color: 'Brown', size: 'Large', price: 219, stock: 11 },
      { id: '4-5', color: 'Black', size: 'Large', price: 219, stock: 13 },
      { id: '4-6', color: 'Tan', size: 'Large', price: 229, stock: 6 }
    ]
  },
  {
    id: '5',
    name: 'Professional Camera Lens',
    description: 'High-performance camera lens for professional photography. Compatible with major camera brands and perfect for portraits and landscapes.',
    basePrice: 899,
    category: 'Electronics',
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    featured: false,
    rating: 4.9,
    reviews: 43,
    variations: [
      { id: '5-1', size: '50mm f/1.4', price: 899, stock: 7 },
      { id: '5-2', size: '85mm f/1.8', price: 1099, stock: 5 },
      { id: '5-3', size: '24-70mm f/2.8', price: 1599, stock: 3 },
      { id: '5-4', size: '70-200mm f/2.8', price: 1899, stock: 2 }
    ]
  }
];