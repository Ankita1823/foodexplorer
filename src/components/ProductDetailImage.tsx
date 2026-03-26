"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductDetailImageProps {
  src?: string;
  alt: string;
  gradient: string;
  emoji: string;
  label: string;
  fallbackImage: string;
}

export function ProductDetailImage({ src, alt, gradient, emoji, label, fallbackImage }: ProductDetailImageProps) {
  const [hasError, setHasError] = useState(false);
  const showErrorOverlay = hasError;
  const displaySrc = src || fallbackImage;
  const showBottomLabel = Boolean(src) || hasError;

  return (
    <div className={`relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br ${gradient} shadow-sm lg:h-full`}>
      <Image
        src={displaySrc}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 360px"
        onError={() => setHasError(true)}
      />
      {showErrorOverlay ? (
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center">
            <p className="text-7xl">{emoji}</p>
            <p className="mt-2 text-sm font-semibold">{label}</p>
          </div>
        </div>
      ) : null}
      {showBottomLabel ? (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent p-4">
          <p className="text-sm font-medium text-white/95">{label}</p>
        </div>
      ) : null}
    </div>
  );
}
