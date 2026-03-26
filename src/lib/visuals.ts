export function getFoodVisual(categoryText?: string) {
  const value = (categoryText || "").toLowerCase();

  if (value.includes("beverage") || value.includes("juice") || value.includes("drink") || value.includes("soda") || value.includes("water") || value.includes("coffee") || value.includes("tea")) {
    return {
      emoji: "🥤",
      gradient: "from-blue-50 to-sky-50",
      label: "Refreshing Drinks",
      fallbackImage: "https://images.unsplash.com/photo-1544145945-f904253d0c71?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("snack") || value.includes("chips") || value.includes("cracker") || value.includes("cookie") || value.includes("nut") || value.includes("seed") || value.includes("popcorn")) {
    return {
      emoji: "🍿",
      gradient: "from-orange-50 to-amber-50",
      label: "Quick Snacks",
      fallbackImage: "https://images.unsplash.com/photo-1599490659223-91522d73fd35?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("dairy") || value.includes("yogurt") || value.includes("milk") || value.includes("cheese") || value.includes("butter") || value.includes("egg")) {
    return {
      emoji: "🥛",
      gradient: "from-slate-50 to-slate-100",
      label: "Dairy & Eggs",
      fallbackImage: "https://images.unsplash.com/photo-1550583724-125581cc258b?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("breakfast") || value.includes("cereal") || value.includes("oat") || value.includes("granola") || value.includes("pancake") || value.includes("waffle")) {
    return {
      emoji: "🥣",
      gradient: "from-yellow-50 to-orange-50",
      label: "Morning Fuel",
      fallbackImage: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("dessert") || value.includes("sweet") || value.includes("chocolate") || value.includes("candy") || value.includes("ice cream") || value.includes("cake") || value.includes("pastry")) {
    return {
      emoji: "🍰",
      gradient: "from-pink-50 to-rose-50",
      label: "Sweet Treats",
      fallbackImage: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("fruit") || value.includes("vegetable") || value.includes("salad") || value.includes("healthy") || value.includes("organic") || value.includes("plant-based")) {
    return {
      emoji: "🥗",
      gradient: "from-green-50 to-emerald-50",
      label: "Fresh & Healthy",
      fallbackImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("meal") || value.includes("dinner") || value.includes("pasta") || value.includes("rice") || value.includes("noodle") || value.includes("pizza") || value.includes("burger")) {
    return {
      emoji: "🍝",
      gradient: "from-red-50 to-orange-50",
      label: "Hearty Meals",
      fallbackImage: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("bakery") || value.includes("bread") || value.includes("toast") || value.includes("bagel") || value.includes("croissant")) {
    return {
      emoji: "🍞",
      gradient: "from-amber-50 to-yellow-50",
      label: "Bakery Fresh",
      fallbackImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("meat") || value.includes("fish") || value.includes("poultry") || value.includes("seafood") || value.includes("beef") || value.includes("chicken") || value.includes("pork")) {
    return {
      emoji: "🥩",
      gradient: "from-rose-50 to-red-50",
      label: "Meats & Seafood",
      fallbackImage: "https://images.unsplash.com/photo-1607623814075-e51df1bdc822?auto=format&fit=crop&q=80&w=1000",
    };
  }

  if (value.includes("sauce") || value.includes("condiment") || value.includes("spread") || value.includes("dip") || value.includes("spice") || value.includes("herb")) {
    return {
      emoji: "🍯",
      gradient: "from-amber-50 to-orange-50",
      label: "Flavors & Spices",
      fallbackImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1000",
    };
  }

  return {
    emoji: "🍴",
    gradient: "from-slate-50 to-slate-100",
    label: "Gourmet Choice",
    fallbackImage: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&q=80&w=1000",
  };
}
