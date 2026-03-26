import { NextRequest, NextResponse } from "next/server";
import { MOCK_CATEGORIES } from "../mock-data";
import { OFF_BASE_URL, offFetch } from "../_shared";

export async function GET(request: NextRequest) {
  try {
    const limit = request.nextUrl.searchParams.get("limit") || "20";
    const url = `${OFF_BASE_URL}/categories.json?page_size=${limit}`;
    const data = await offFetch<{ tags?: Array<{ id?: string; name?: string }> }>(url);

    const categories = (data.tags ?? [])
      .map((tag) => ({
        slug: (tag.id || "").replace("en:", ""),
        name: tag.name || "",
      }))
      .filter((item) => item.slug && item.name);

    const uniqueBySlug = new Map<string, { slug: string; name: string }>();
    for (const item of categories) {
      if (!uniqueBySlug.has(item.slug)) uniqueBySlug.set(item.slug, item);
    }

    return NextResponse.json({ categories: Array.from(uniqueBySlug.values()) });
  } catch {
    return NextResponse.json({ categories: MOCK_CATEGORIES });
  }
}
