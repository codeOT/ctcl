import { fetchHeroCommodityPrices } from "@lib/commodityPriceApi";

const CACHE_TTL_MS = 20 * 60 * 1000; // 20 minutes

// Module-level cache shared across all requests on this server instance.
// This guarantees CommodityPriceAPI is only called once per TTL window,
// no matter how many visitors load the page.
let cache = {
  data: null,
  expiresAt: 0,
};

let inFlight = null;

export const dynamic = "force-dynamic";

const getApiKey = () =>
  process.env.COMMODITY_PRICE_API_KEY ?? process.env.COMMODITY_API_KEY;

async function getCommodityPrices(apiKey) {
  const now = Date.now();

  if (cache.data && cache.expiresAt > now) {
    return cache.data;
  }

  // De-duplicate concurrent refreshes so a burst of visitors triggers
  // only one upstream fetch.
  if (inFlight) {
    return inFlight;
  }

  inFlight = (async () => {
    try {
      const data = await fetchHeroCommodityPrices(apiKey);
      cache = { data, expiresAt: Date.now() + CACHE_TTL_MS };
      return data;
    } finally {
      inFlight = null;
    }
  })();

  return inFlight;
}

export async function GET() {
  const apiKey = getApiKey();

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
    const data = await getCommodityPrices(apiKey);
    return Response.json(data, {
      headers: {
        "Cache-Control": "public, max-age=1200, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    // If a refresh fails but we still hold stale data, serve it rather than
    // breaking the ticker.
    if (cache.data) {
      return Response.json(cache.data, {
        headers: { "Cache-Control": "public, max-age=60" },
      });
    }

    console.error("Commodity prices fetch failed:", error?.message ?? error);
    return Response.json(
      { error: error.message || "Failed to fetch commodity prices" },
      { status: 502 }
    );
  }
}
