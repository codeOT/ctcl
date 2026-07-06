import { fetchHeroCommodityPrices } from "@lib/commodityPriceApi";

export const revalidate = 60;

export async function GET() {
  const apiKey =
    process.env.COMMODITY_PRICE_API_KEY ?? process.env.COMMODITY_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        error:
          "COMMODITY_PRICE_API_KEY is not configured. Add it to your .env.local file.",
      },
      { status: 503 }
    );
  }

  try {
    const data = await fetchHeroCommodityPrices(apiKey);
    return Response.json(data);
  } catch (error) {
    console.error("Commodity prices fetch failed:", error?.message ?? error);
    return Response.json(
      { error: error.message || "Failed to fetch commodity prices" },
      { status: 502 }
    );
  }
}
