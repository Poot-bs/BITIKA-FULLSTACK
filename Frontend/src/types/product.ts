export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  category: string;
  subcategory?: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount?: number;
  featured: boolean;
  new: boolean;
  sale: boolean;
  specifications?: {
    [key: string]: string;
  };
  features: string[];
  dimensions?: {
    length: number;
    width: number;
    height: number;
    unit: string;
  };
  weight?: {
    value: number;
    unit: string;
  };
  brand?: string;
  sku: string;
  createdAt: string;
  updatedAt: string;
};

export type ProductCategory = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: number;
  children?: ProductCategory[];
};

export type ProductFilter = {
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  rating?: number;
  inStock?: boolean;
  featured?: boolean;
  tags?: string[];
  search?: string;
};

export type SortOption = {
  value: string;
  label: string;
};
