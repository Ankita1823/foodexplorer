"use client";

import { useFavorites } from "@/context/FavoritesContext";
import { getNutritionGradeLetter, getPrimaryCategory, getProductTitle, parseLabels, nutritionGradeClasses } from "@/lib/product";
import { getFoodVisual } from "@/lib/visuals";
import { Product } from "@/types/product";
import Image from "next/image";
import { useState } from "react";

export function ProductDetailClient({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isMarkedFavorite = isFavorite(product.code);
  const nutriments = product.nutriments || {};
  const gradeLetter = getNutritionGradeLetter(product).toLowerCase();
  const category = getPrimaryCategory(product);
  const labels = parseLabels(product.labels, 12);
  const visual = getFoodVisual(product.categories);
  const imageUrl = product.image_front_url || product.image_url;
  const [hasImageError, setHasImageError] = useState(false);
  const displaySrc = !imageUrl || hasImageError ? visual.fallbackImage : imageUrl;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Image */}
      <div className="lg:col-span-5">
        <div className={`relative aspect-square overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br ${visual.gradient} shadow-2xl shadow-slate-200/50`}>
          <Image
            src={displaySrc}
            alt={getProductTitle(product)}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
            onError={() => setHasImageError(true)}
          />
          <div className="absolute top-6 left-6">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-black shadow-xl backdrop-blur-md ${
                nutritionGradeClasses[gradeLetter] || "bg-slate-100 text-slate-700"
              }`}
            >
              {gradeLetter.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Details */}
      <div className="lg:col-span-7">
        <section className="h-full space-y-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                {category}
              </span>
              <button
                onClick={() => toggleFavorite(product)}
                className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all active:scale-90 ${
                  isMarkedFavorite ? "bg-orange-500 text-white shadow-orange-200" : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isMarkedFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </button>
            </div>
            
            <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              {getProductTitle(product)}
            </h1>
            
            <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <span className="text-slate-300">Brand:</span>
                <span className="text-slate-900">{product.brands || "Generic"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-300">Quantity:</span>
                <span className="text-slate-900">{product.quantity || "N/A"}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Nutritional Profile (per 100g)</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-orange-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Energy</p>
                <p className="mt-1 text-xl font-black text-slate-900">{nutriments["energy-kcal_100g"] ?? "N/A"}<span className="text-sm font-bold text-slate-400 ml-1">kcal</span></p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-orange-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Fat</p>
                <p className="mt-1 text-xl font-black text-slate-900">{nutriments.fat_100g ?? "N/A"}<span className="text-sm font-bold text-slate-400 ml-1">g</span></p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-orange-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Carbs</p>
                <p className="mt-1 text-xl font-black text-slate-900">{nutriments.carbohydrates_100g ?? "N/A"}<span className="text-sm font-bold text-slate-400 ml-1">g</span></p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-orange-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Protein</p>
                <p className="mt-1 text-xl font-black text-slate-900">{nutriments.proteins_100g ?? "N/A"}<span className="text-sm font-bold text-slate-400 ml-1">g</span></p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Ingredients</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {product.ingredients_text || product.ingredients_text_en || "No ingredients information available for this product."}
            </p>
          </div>

          {labels.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Labels & Certifications</h2>
              <div className="flex flex-wrap gap-2">
                {labels.map((label) => (
                  <span key={label} className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-600">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
