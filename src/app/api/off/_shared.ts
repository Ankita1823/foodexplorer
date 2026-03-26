export const OFF_BASE_URL = "https://world.openfoodfacts.org";

export const PRODUCT_FIELDS = [
  "code",
  "product_name",
  "product_name_en",
  "image_front_url",
  "image_url",
  "categories",
  "ingredients_text",
  "ingredients_text_en",
  "nutrition_grades",
  "nutriments",
  "labels",
  "quantity",
  "brands",
].join(",");

export async function offFetch<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "FoodProductExplorer/1.0 (internship-project)",
    },
    next: { revalidate: 600 },
  });

  if (!response.ok) {
    throw new Error(`OpenFoodFacts request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
