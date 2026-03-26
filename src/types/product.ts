export interface Nutriments {
  "energy-kcal_100g"?: number;
  fat_100g?: number;
  carbohydrates_100g?: number;
  proteins_100g?: number;
}

export interface Product {
  code: string;
  product_name?: string;
  product_name_en?: string;
  image_front_url?: string;
  image_url?: string;
  categories?: string;
  ingredients_text?: string;
  ingredients_text_en?: string;
  nutrition_grades?: string;
  nutriments?: Nutriments;
  labels?: string;
  quantity?: string;
  brands?: string;
}

export interface ProductApiResponse {
  products?: Product[];
  count?: number;
  page?: number;
  page_count?: number;
}

export interface CategoryOption {
  slug: string;
  name: string;
}
