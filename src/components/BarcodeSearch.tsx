"use client";

import { getProductByBarcode } from "@/services/api";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function BarcodeSearch() {
  const router = useRouter();
  const [barcode, setBarcode] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!barcode.trim()) return;
    setIsSearching(true);
    setError("");

    try {
      const product = await getProductByBarcode(barcode.trim());
      if (!product?.code) {
        setError("No product found for this barcode.");
        return;
      }
      router.push(`/product/${product.code}`);
    } catch {
      setError("Could not fetch barcode details right now.");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="space-y-2">
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={barcode}
          onChange={(event) => setBarcode(event.target.value)}
          placeholder="Search by barcode..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
        />
        <button
          type="submit"
          disabled={isSearching}
          className="h-12 shrink-0 rounded-xl bg-orange-500 px-4 text-sm font-medium text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSearching ? "Searching..." : "Find"}
        </button>
      </form>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
