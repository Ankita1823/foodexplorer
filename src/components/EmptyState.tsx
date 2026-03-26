"use client";

import Image from "next/image";

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-slate-100 bg-white p-12 text-center shadow-xl shadow-slate-100/50">
      <div className="relative mb-8 h-48 w-48 overflow-hidden rounded-full border-8 border-slate-50 shadow-inner">
        <Image
          src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=500"
          alt="No results found"
          fill
          className="object-cover opacity-80 grayscale transition-all duration-500 hover:grayscale-0"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-orange-500/10">
          <span className="text-6xl animate-bounce">🔍</span>
        </div>
      </div>
      <h3 className="max-w-xs text-2xl font-black tracking-tight text-slate-900">{message}</h3>
      <p className="mt-3 max-w-sm text-sm font-medium leading-relaxed text-slate-500">
        We couldn&apos;t find exactly what you were looking for. Try a broader search or explore our popular categories.
      </p>
      <button 
        onClick={() => window.location.reload()}
        className="mt-8 rounded-2xl bg-slate-900 px-8 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-orange-600 active:scale-95"
      >
        Reset Search
      </button>
    </div>
  );
}
