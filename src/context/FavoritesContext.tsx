"use client";

import { Product } from "@/types/product";
import { createContext, useContext, useState } from "react";

interface FavoritesContextValue {
  favorites: Product[];
  isFavorite: (code: string) => boolean;
  toggleFavorite: (product: Product) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Product[]>([]);

  function isFavorite(code: string) {
    return favorites.some((item) => item.code === code);
  }

  function toggleFavorite(product: Product) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.code === product.code);
      if (exists) {
        return prev.filter((item) => item.code !== product.code);
      }
      return [product, ...prev];
    });
  }

  const value = {
    favorites,
    isFavorite,
    toggleFavorite,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }
  return context;
}
