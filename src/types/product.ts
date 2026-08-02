// src/types/product.ts
export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  salePrice?: number;
  discountPercent?: number;
};