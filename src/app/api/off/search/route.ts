import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCTS } from "../mock-data";
import { OFF_BASE_URL, offFetch, PRODUCT_FIELDS } from "../_shared";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") || "";
  try {
    const page = request.nextUrl.searchParams.get("page") || "1";
    const pageSize = request.nextUrl.searchParams.get("pageSize") || "12";
    const encoded = encodeURIComponent(query);

    const url = `${OFF_BASE_URL}/cgi/search.pl?search_terms=${encoded}&search_simple=1&action=process&json=true&page=${page}&page_size=${pageSize}&fields=${PRODUCT_FIELDS}`;
    const data = await offFetch(url);
    return NextResponse.json(data);
  } catch {
    const filtered = MOCK_PRODUCTS.filter((item) =>
      (item.product_name || item.product_name_en || "").toLowerCase().includes(query.toLowerCase()),
    );
    return NextResponse.json({ products: filtered });
  }
}
