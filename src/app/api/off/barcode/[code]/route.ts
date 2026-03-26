import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCTS } from "../../mock-data";
import { OFF_BASE_URL, offFetch } from "../../_shared";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  try {
    const url = `${OFF_BASE_URL}/api/v0/product/${encodeURIComponent(code)}.json`;
    const data = await offFetch<{ status?: number; product?: unknown }>(url);
    if (data.status !== 1) {
      const found = MOCK_PRODUCTS.find((item) => item.code === code);
      if (found) {
        return NextResponse.json({ status: 1, product: found });
      }
    }
    return NextResponse.json(data);
  } catch {
    const found = MOCK_PRODUCTS.find((item) => item.code === code);
    return NextResponse.json({ status: found ? 1 : 0, product: found });
  }
}
