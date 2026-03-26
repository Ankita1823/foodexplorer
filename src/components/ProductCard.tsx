"use client";

import { useFavorites } from "@/context/FavoritesContext";
import {
  getProductIngredientsPreview,
  getProductTitle,
  getNutritionGradeLetter,
  getPrimaryCategory,
  parseLabels,
  nutritionGradeClasses,
} from "@/lib/product";
import { getFoodVisual } from "@/lib/visuals";
import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const gradeLetter = getNutritionGradeLetter(product).toLowerCase();
  const isMarkedFavorite = isFavorite(product.code);
  const imageUrl = product.image_front_url || product.image_url;
  const visual = getFoodVisual(product.categories);
  const [hasImageError, setHasImageError] = useState(false);
  const displaySrc = !imageUrl || hasImageError ? visual.fallbackImage : imageUrl;
  const showErrorOverlay = hasImageError || !imageUrl;
  const category = getPrimaryCategory(product);
  const labels = parseLabels(product.labels, 2);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-200/60">
      {/* Category Badge - Swiggy/Zomato style */}
      <div className="absolute top-4 right-4 z-20">
        <span className="rounded-lg bg-orange-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-lg">
          {category}
        </span>
      </div>

      {/* Save Button - Heart Icon */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(product);
        }}
        className={`absolute top-4 left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 active:scale-90 ${
          isMarkedFavorite
            ? "bg-rose-500 text-white shadow-lg shadow-rose-500/40"
            : "bg-white/90 text-slate-400 hover:text-rose-500 shadow-sm"
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isMarkedFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" className="h-5 w-5">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </button>

      <Link href={`/product/${product.code}`} className="flex flex-1 flex-col">
        {/* Image Container - Clean & Studio Style */}
        <div className="relative h-64 w-full overflow-hidden bg-white p-4">
          <Image
            src={displaySrc}
            alt={getProductTitle(product)}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={`object-contain transition duration-700 group-hover:scale-110 ${showErrorOverlay ? 'p-4' : ''}`}
            onError={() => setHasImageError(true)}
          />
          
          {/* Nutrition Badge Overlay - Minimalist */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-black shadow-md ${
                nutritionGradeClasses[gradeLetter] || "bg-slate-100 text-slate-700"
              }`}
            >
              {gradeLetter.toUpperCase()}
            </span>
            {product.quantity && (
              <span className="rounded-lg bg-slate-900/80 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                {product.quantity}
              </span>
            )}
          </div>
        </div>

        {/* Content - High Contrast & Clean */}
        <div className="flex flex-1 flex-col space-y-2 p-6 pt-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">{product.brands?.split(',')[0] || "HealthCheck"}</p>
          </div>
          <h2 className="line-clamp-1 text-xl font-black tracking-tight text-slate-900 transition-colors group-hover:text-orange-600">
            {getProductTitle(product)}
          </h2>
          <p className="line-clamp-2 text-xs font-medium leading-relaxed text-slate-400">
            {getProductIngredientsPreview(product)}
          </p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {labels.map((label) => (
              <span
                key={label}
                className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-slate-500 border border-slate-100 transition-colors group-hover:bg-orange-50 group-hover:text-orange-600 group-hover:border-orange-100"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
