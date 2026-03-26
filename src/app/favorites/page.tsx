"use client";

import { EmptyState } from "@/components/EmptyState";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <h1 className="mb-4 text-2xl font-bold text-slate-900">Your Favorites</h1>
        {favorites.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState message="You haven't saved any favorites yet." />
        )}
      </main>
    </div>
  );
}
