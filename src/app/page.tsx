"use client";

import { BarcodeSearch } from "@/components/BarcodeSearch";
import { CategoryFilter } from "@/components/CategoryFilter";
import { EmptyState } from "@/components/EmptyState";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { SearchBar } from "@/components/SearchBar";
import { SortSelect } from "@/components/SortSelect";
import { useDebounce } from "@/hooks/useDebounce";
import { sortProducts, SortValue } from "@/lib/product";
import { getCategories, getProducts, getProductsByCategory, searchProducts } from "@/services/api";
import { CategoryOption, Product } from "@/types/product";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const PAGE_SIZE = 12;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sortBy, setSortBy] = useState<SortValue>("name-asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");
  const [showBarcodeSearch, setShowBarcodeSearch] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(1);
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const sortedProducts = useMemo(() => sortProducts(products, sortBy), [products, sortBy]);

  const hasFilters = Boolean(searchTerm || selectedCategory);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    if (value) setSelectedCategory("");
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    if (value) setSearchTerm("");
  };

  useEffect(() => {
    async function loadCategories() {
      try {
        const categoryList = await getCategories(24);
        setCategories(categoryList);
      } catch {
        setCategories([
          { slug: "beverages", name: "Beverages" },
          { slug: "snacks", name: "Snacks" },
          { slug: "dairies", name: "Dairy" },
          { slug: "breakfasts", name: "Breakfast" },
          { slug: "cereals", name: "Cereals" },
        ]);
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {
    async function loadInitialProducts() {
      setIsLoading(true);
      setError("");
      pageRef.current = 1;
      setHasMore(true);

      try {
        const results = debouncedSearchTerm
          ? await searchProducts(debouncedSearchTerm, 1, PAGE_SIZE)
          : selectedCategory
            ? await getProductsByCategory(selectedCategory, 1, PAGE_SIZE)
            : await getProducts(1, PAGE_SIZE);
        const filtered = results.filter((product) => Boolean(product.code));
        setProducts(filtered);
        setHasMore(filtered.length === PAGE_SIZE);
      } catch {
        setError("Unable to load products right now. Please try again in a moment.");
        setProducts([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    }

    loadInitialProducts();
  }, [debouncedSearchTerm, selectedCategory]);

  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore || isLoading || !hasMore) return;

    const nextPage = pageRef.current + 1;
    setIsLoadingMore(true);
    setError("");

    try {
      const results = debouncedSearchTerm
        ? await searchProducts(debouncedSearchTerm, nextPage, PAGE_SIZE)
        : selectedCategory
          ? await getProductsByCategory(selectedCategory, nextPage, PAGE_SIZE)
          : await getProducts(nextPage, PAGE_SIZE);

      const filtered = results.filter((product) => Boolean(product.code));
      pageRef.current = nextPage;
      setProducts((prev) => [...prev, ...filtered]);
      setHasMore(filtered.length === PAGE_SIZE);
    } catch {
      setError("Could not load more products right now.");
    } finally {
      setIsLoadingMore(false);
    }
  }, [debouncedSearchTerm, hasMore, isLoading, isLoadingMore, selectedCategory]);

  useEffect(() => {
    if (!loadMoreRef.current) return;
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        handleLoadMore();
      },
      { root: null, rootMargin: "600px", threshold: 0.01 },
    );

    const el = loadMoreRef.current;
    observer.observe(el);
    return () => observer.disconnect();
  }, [handleLoadMore, hasMore]);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 py-20 sm:py-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000"
            alt="Swiggy Zomato style food background"
            fill
            priority
            className="object-cover brightness-[0.3] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/60 to-slate-900" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
              Eat Better, <span className="text-orange-500">Live Better</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Discover nutrition facts for millions of food products. Scan barcodes, search by category, and make informed choices for a healthier lifestyle.
            </p>
            
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="w-full max-w-md">
                <SearchBar value={searchTerm} onChange={handleSearchChange} />
              </div>
              <button
                onClick={() => setShowBarcodeSearch((prev) => !prev)}
                className="flex items-center gap-2 rounded-2xl bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/></svg>
                {showBarcodeSearch ? "Close Scanner" : "Scan Barcode"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        {showBarcodeSearch && (
          <div className="mb-8 rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Barcode Scanner</h2>
              <button onClick={() => setShowBarcodeSearch(false)} className="text-slate-400 hover:text-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            <BarcodeSearch />
          </div>
        )}

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("")}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                selectedCategory === "" ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              All Products
            </button>
            {categories.slice(0, 5).map((c) => (
              <button
                key={c.slug}
                onClick={() => setSelectedCategory(c.slug)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                  selectedCategory === c.slug ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <CategoryFilter categories={categories} selectedCategory={selectedCategory} onChange={handleCategoryChange} />
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>
        </div>

        {hasFilters && (
          <div className="mb-6 flex items-center justify-between rounded-2xl bg-orange-50 px-6 py-4 border border-orange-100">
            <p className="text-sm font-medium text-orange-800">
              Showing results for <span className="font-bold">&quot;{searchTerm || selectedCategory}&quot;</span>
            </p>
            <button onClick={clearFilters} className="text-sm font-bold text-orange-600 hover:underline">
              Clear All Filters
            </button>
          </div>
        )}

        {error ? <p className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}

        {isLoading ? (
          <ProductGridSkeleton count={12} />
        ) : sortedProducts.length ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedProducts.map((product) => (
                <ProductCard key={product.code} product={product} />
              ))}
            </div>
            {hasMore ? (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="h-12 rounded-xl bg-orange-500 px-8 text-sm font-medium text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoadingMore ? "Loading..." : "Load More Products"}
                </button>
              </div>
            ) : null}
            <div ref={loadMoreRef} className="h-8" />
          </>
        ) : (
          <EmptyState message="No products matched your filters. Try a different search term or category." />
        )}
      </main>
    </div>
  );
}
