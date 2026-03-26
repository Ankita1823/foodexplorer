import { Product } from "@/types/product";

export type SortValue = "name-asc" | "name-desc" | "nutrition-asc" | "nutrition-desc";

export const nutritionGradeClasses: Record<string, string> = {
  a: "bg-[#038141] text-white",
  b: "bg-[#85bb2f] text-white",
  c: "bg-[#fecb02] text-slate-900",
  d: "bg-[#ee8100] text-white",
  e: "bg-[#e63e11] text-white",
};

export function getProductTitle(product: Product): string {
  return product.product_name || product.product_name_en || "Unknown product";
}

export function getProductIngredientsPreview(product: Product): string {
  const text = product.ingredients_text || product.ingredients_text_en || "No ingredients listed";
  return text.length > 100 ? `${text.slice(0, 100)}...` : text;
}

export function getPrimaryCategory(product: Product): string {
  const categories = (product.categories || "").split(",").map((c) => c.trim()).filter(Boolean);
  return categories[0] || "Uncategorized";
}

export function getNutritionGradeLetter(product: Product): string {
  const raw = product.nutrition_grades || "";
  const letter = raw.trim().charAt(0).toLowerCase();
  return letter ? letter.toUpperCase() : "N/A";
}

export function parseLabels(labelsText?: string, limit = 3): string[] {
  if (!labelsText) return [];
  const parts = labelsText
    .split(/[,;]+/g)
    .map((p) => p.trim())
    .filter(Boolean);

  const unique = Array.from(new Set(parts));
  return unique.slice(0, limit);
}

export function sortProducts(products: Product[], sortBy: SortValue): Product[] {
  return [...products].sort((a, b) => {
    const nameA = getProductTitle(a).toLowerCase();
    const nameB = getProductTitle(b).toLowerCase();
    const gradeA = (a.nutrition_grades || "z").toLowerCase();
    const gradeB = (b.nutrition_grades || "z").toLowerCase();

    switch (sortBy) {
      case "name-desc":
        return nameB.localeCompare(nameA);
      case "nutrition-asc":
        return gradeA.localeCompare(gradeB);
      case "nutrition-desc":
        return gradeB.localeCompare(gradeA);
      case "name-asc":
      default:
        return nameA.localeCompare(nameB);
    }
  });
}
