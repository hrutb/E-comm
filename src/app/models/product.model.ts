export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  stock: number;
  image: string;
  brand: string;
  rating: string | number;
}

export interface BackendProduct {
  _id: string;
  product_name: string;
  product_category_tree?: string[];
  discounted_price?: number;
  retail_price?: number;
  image?: string[];
  brand?: string;
  product_rating?: string | number;
}
