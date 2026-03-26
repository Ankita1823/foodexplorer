import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCTS } from "../mock-data";
import { OFF_BASE_URL, offFetch, PRODUCT_FIELDS } from "../_shared";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") || "";
  try {
    const page = request.nextUrl.searchParams.get("page") || "1";
    const pageSize = request.nextUrl.searchParams.get("pageSize") || "12";
    const encoded = encodeURIComponent(category);

    const url = `${OFF_BASE_URL}/category/${encoded}.json?page=${page}&page_size=${pageSize}&fields=${PRODUCT_FIELDS}`;
    const data = await offFetch(url);
    return NextResponse.json(data);
  } catch {
    const filtered = MOCK_PRODUCTS.filter((item) =>
      (item.categories || "").toLowerCase().includes(category.replace("-", " ").toLowerCase()),
    );
    return NextResponse.json({ products: filtered.length ? filtered : MOCK_PRODUCTS });
  }
}
