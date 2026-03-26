import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductDetailImage } from "@/components/ProductDetailImage";
import { getProductTitle } from "@/lib/product";
import { getFoodVisual } from "@/lib/visuals";
import { Product } from "@/types/product";
import { MOCK_PRODUCTS } from "@/app/api/off/mock-data";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{ code: string }>;
};

async function getServerProductByBarcode(code: string): Promise<Product | null> {
  try {
    const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(code)}.json`, {
      headers: {
        "User-Agent": "FoodProductExplorer/1.0 (internship-project)",
      },
      next: { revalidate: 600 },
    });

    if (!response.ok) throw new Error("Unreachable product endpoint");
    const data = (await response.json()) as { product?: Product; status?: number };
    if (data.status !== 1 || !data.product) {
      return MOCK_PRODUCTS.find((item) => item.code === code) || null;
    }
    return data.product;
  } catch {
    return MOCK_PRODUCTS.find((item) => item.code === code) || null;
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { code } = await params;
  const product = await getServerProductByBarcode(code);

  if (!product) {
    return {
      title: "Product Not Found | Food Product Explorer",
    };
  }

  return {
    title: `${getProductTitle(product)} | Food Product Explorer`,
    description: `Nutrition and ingredient details for ${getProductTitle(product)} from OpenFoodFacts.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { code } = await params;
  const product = await getServerProductByBarcode(code);

  if (!product) {
    notFound();
  }
  const visual = getFoodVisual(product.categories);

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-white px-4 py-6 md:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Link href="/" className="mb-4 inline-flex text-sm font-medium text-rose-600 hover:text-rose-700">
          ← Back to products
        </Link>
        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <ProductDetailImage
            src={product.image_front_url || product.image_url}
            alt={getProductTitle(product)}
            gradient={visual.gradient}
            emoji={visual.emoji}
            label={visual.label}
            fallbackImage={visual.fallbackImage}
          />
          <ProductDetailClient product={product} />
        </div>
      </div>
    </main>
  );
}
