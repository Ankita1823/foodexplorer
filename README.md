# Food Product Explorer

Food Product Explorer is a production-ready Next.js web application that helps users discover and evaluate food products using the OpenFoodFacts API.

It includes search, barcode lookup, category filtering, sorting, product details, modern responsive UI, and a favorites feature using Context API.

## Project Overview

This project is designed for internship-level evaluation with an emphasis on:

- Clean architecture and modular code
- Reusable UI components
- Graceful handling of loading, error, and missing data states
- Real-world API integration and responsive UX

## Features

- Homepage product feed with cards:
  - Product name
  - Product image
  - Category
  - Ingredients preview
  - Nutrition grade badge (A-E)
- Skeleton loading while fetching
- Load More pagination
- Real-time product search with debounce
- Barcode search with redirect to product detail
- Dynamic category filter (fallback categories included)
- Sorting by:
  - Name (A-Z, Z-A)
  - Nutrition grade (A-E, E-A)
- Product detail page at `/product/[code]`:
  - Large product image
  - Full ingredients
  - Nutritional values (energy, fat, carbs, proteins)
  - Labels/brand/quantity
- Favorites feature with React Context API
- Responsive modern UI with Tailwind CSS
- SEO-friendly metadata

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Native Fetch API
- Context API for favorites state

## API Used

Data is fetched from OpenFoodFacts:

- Product list:
  - `https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=true`
- Search by name:
  - `https://world.openfoodfacts.org/cgi/search.pl?search_terms={name}&json=true`
- Search by barcode:
  - `https://world.openfoodfacts.org/api/v0/product/{barcode}.json`
- Category products:
  - `https://world.openfoodfacts.org/category/{category}.json`
- Categories list:
  - `https://world.openfoodfacts.org/categories.json`

## Folder Structure

```txt
src/
  app/
    not-found.tsx
    page.tsx
    layout.tsx
    providers.tsx
    product/[code]/page.tsx
  components/
    BarcodeSearch.tsx
    CategoryFilter.tsx
    EmptyState.tsx
    Navbar.tsx
    ProductCard.tsx
    ProductDetailClient.tsx
    ProductGridSkeleton.tsx
    SearchBar.tsx
    SortSelect.tsx
  context/
    FavoritesContext.tsx
  hooks/
    useDebounce.ts
  lib/
    product.ts
  services/
    api.ts
  types/
    product.ts
```

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd food
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Open:
   - [http://localhost:3000](http://localhost:3000)

## Production Validation

Use these commands before deployment:

```bash
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push your project to GitHub.
2. Go to [https://vercel.com](https://vercel.com) and import your GitHub repository.
3. Keep default settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output: managed by Next.js
4. Click **Deploy**.
5. After deployment, Vercel provides a live URL.

## Time Taken

Approximate implementation time: **8-10 hours** (including architecture, UI polish, and testing).
