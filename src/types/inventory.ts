export type Category = 'men' | 'women' | 'children' | 'unisex';

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  images?: string[];
  category: Category;
  description: string;
  badge?: string;
  sku: string;
  colors: string[];
  sizes: string[];
}

export interface InventoryState {
  products: Product[];
}