import { CategoryOption, Product, ProductApiResponse } from "@/types/product";

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 600 } });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getProducts(page = 1, pageSize = 12): Promise<Product[]> {
  const url = `/api/off/products?page=${page}&pageSize=${pageSize}`;
  const data = await fetchJson<ProductApiResponse>(url);
  return data.products ?? [];
}

export async function searchProducts(
  searchTerm: string,
  page = 1,
  pageSize = 12,
): Promise<Product[]> {
  const encoded = encodeURIComponent(searchTerm);
  const url = `/api/off/search?query=${encoded}&page=${page}&pageSize=${pageSize}`;
  const data = await fetchJson<ProductApiResponse>(url);
  return data.products ?? [];
}

export async function getProductsByCategory(
  category: string,
  page = 1,
  pageSize = 12,
): Promise<Product[]> {
  const encoded = encodeURIComponent(category);
  const url = `/api/off/category?category=${encoded}&page=${page}&pageSize=${pageSize}`;
  const data = await fetchJson<ProductApiResponse>(url);
  return data.products ?? [];
}

export async function getProductByBarcode(code: string): Promise<Product | null> {
  const url = `/api/off/barcode/${encodeURIComponent(code)}`;
  const data = await fetchJson<{ product?: Product; status?: number }>(url);
  if (data.status !== 1 || !data.product) {
    return null;
  }
  return data.product;
}

export async function getCategories(limit = 20): Promise<CategoryOption[]> {
  const url = `/api/off/categories?limit=${limit}`;
  const data = await fetchJson<{ categories?: CategoryOption[] }>(url);
  return data.categories ?? [];
}
