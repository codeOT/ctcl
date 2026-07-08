export const HERO_COMMODITIES = [
  { symbol: "CC", name: "Cocoa", category: "Soft" },
  { symbol: "CA", name: "Coffee", category: "Soft" },
  { symbol: "SOYBEAN-SPOT", name: "Soya Beans", category: "Soft" },
  { symbol: "CORN", name: "Maize", category: "Soft" },
  { symbol: "RR-FUT", name: "Rice", category: "Soft" },
  { symbol: "XAU", name: "Gold", category: "Hard" },
  { symbol: "XAG", name: "Silver", category: "Hard" },
  { symbol: "HG-SPOT", name: "Copper", category: "Hard" },
  { symbol: "AL-SPOT", name: "Aluminium", category: "Hard" },
  { symbol: "ZINC", name: "Zinc", category: "Hard" },
];

const BASE_URL = "https://api.commoditypriceapi.com/v2";
const BATCH_SIZE = 3;

// Cache each upstream URL in Next.js's shared Data Cache. This cache is
// shared across every page load and server instance, so repeated visits do
// NOT trigger new CommodityPriceAPI requests until it expires.
const PRICE_REVALIDATE_SECONDS = 20 * 60; // live prices: 20 minutes
const CHANGE_REVALIDATE_SECONDS = 6 * 60 * 60; // 7-day change %: 6 hours

const formatDate = (date) => date.toISOString().slice(0, 10);

const getQuoteCode = (meta) =>
  meta?.currency?.code ??
  meta?.currency?.symbol ??
  meta?.quote ??
  meta?.quoteCurrency ??
  "USD";

const isUsCentQuote = (meta) => {
  const code = getQuoteCode(meta);
  return code === "US Cent" || code === "¢" || /cent/i.test(String(code));
};

const getCurrencySymbol = (meta) => {
  const code = getQuoteCode(meta);

  if (code === "USD" || code === "$") return "$";
  if (isUsCentQuote(meta)) return "¢";
  return code;
};

const formatUnitLabel = (meta) => {
  const unit = meta?.unit ?? meta?.measuringUnit ?? meta?.measureUnit ?? "";
  if (!unit) return "";

  const unitLabels = {
    Bu: "/bushel",
    "T.oz": "/oz",
    T: "/MT",
    Lb: "/lb",
    Cwt: "/cwt",
    Bbl: "/bbl",
  };

  return unitLabels[unit] ?? `/${unit}`;
};

export const formatCommodityPrice = (rate, meta) => {
  if (rate == null || Number.isNaN(Number(rate))) {
    return { price: "—", unit: "" };
  }

  const numericRate = Number(rate);
  const unit = formatUnitLabel(meta);

  // US grain futures (soya, maize/corn) are quoted in ¢/bushel — convert to $/bushel
  if (isUsCentQuote(meta)) {
    const dollarsPerUnit = numericRate / 100;
    return {
      price: `$${dollarsPerUnit.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      unit,
    };
  }

  const currencySymbol = getCurrencySymbol(meta);

  const formatted =
    numericRate >= 1000
      ? numericRate.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : numericRate.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 4,
        });

  return {
    price: `${currencySymbol}${formatted}`,
    unit,
  };
};

export const formatChangePercent = (changePercent) => {
  if (changePercent == null || Number.isNaN(Number(changePercent))) {
    return "0.0%";
  }

  const value = Number(changePercent);
  const prefix = value > 0 ? "+" : value < 0 ? "" : "";
  return `${prefix}${value.toFixed(1)}%`;
};

function parseApiError(body, status) {
  if (typeof body?.message === "string") return body.message;
  if (typeof body?.error === "string") return body.error;
  if (typeof body?.error?.message === "string") return body.error.message;
  return `CommodityPriceAPI error (${status})`;
}

async function commodityPriceFetch(
  path,
  apiKey,
  revalidate = PRICE_REVALIDATE_SECONDS
) {
  const separator = path.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${path}${separator}apiKey=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    headers: { "x-api-key": apiKey },
    next: { revalidate },
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(parseApiError(body, response.status));
  }

  if (body?.success === false) {
    throw new Error(parseApiError(body, response.status));
  }

  return body;
}

function getMetadata(latest) {
  return latest?.metaData ?? latest?.metadata ?? {};
}

async function fetchLatestRatesBatched(apiKey, symbols) {
  const merged = {
    success: true,
    timestamp: null,
    rates: {},
    metaData: {},
  };

  // Fastest path: one request for all symbols (1 API call total).
  try {
    const symbolQuery = symbols.map(encodeURIComponent).join(",");
    const latest = await commodityPriceFetch(
      `/rates/latest?symbols=${symbolQuery}`,
      apiKey
    );
    merged.timestamp = latest.timestamp ?? merged.timestamp;
    Object.assign(merged.rates, latest.rates ?? {});
    Object.assign(merged.metaData, getMetadata(latest));

    if (Object.keys(merged.rates).length) {
      return merged;
    }
  } catch (allError) {
    console.warn(
      "Commodity single fetch failed, falling back to batches:",
      allError.message
    );
  }

  // Fallback: batches of 3, then individual symbols.
  const batches = [];
  for (let i = 0; i < symbols.length; i += BATCH_SIZE) {
    batches.push(symbols.slice(i, i + BATCH_SIZE));
  }

  for (const batch of batches) {
    try {
      const symbolQuery = batch.map(encodeURIComponent).join(",");
      const latest = await commodityPriceFetch(
        `/rates/latest?symbols=${symbolQuery}`,
        apiKey
      );

      merged.timestamp = latest.timestamp ?? merged.timestamp;
      Object.assign(merged.rates, latest.rates ?? {});
      Object.assign(merged.metaData, getMetadata(latest));
    } catch (batchError) {
      console.warn(
        "Commodity batch fetch failed, retrying individually:",
        batchError.message
      );

      for (const symbol of batch) {
        try {
          const latest = await commodityPriceFetch(
            `/rates/latest?symbols=${encodeURIComponent(symbol)}`,
            apiKey
          );
          merged.timestamp = latest.timestamp ?? merged.timestamp;
          Object.assign(merged.rates, latest.rates ?? {});
          Object.assign(merged.metaData, getMetadata(latest));
        } catch (symbolError) {
          console.warn(`Skipping symbol ${symbol}:`, symbolError.message);
        }
      }
    }
  }

  return merged;
}

async function fetchFluctuationBatched(apiKey, symbols, startDate, endDate) {
  const merged = { rates: {} };

  // Fastest path: one request for all symbols (1 API call total).
  try {
    const symbolQuery = symbols.map(encodeURIComponent).join(",");
    const fluctuation = await commodityPriceFetch(
      `/rates/fluctuation?symbols=${symbolQuery}&startDate=${startDate}&endDate=${endDate}`,
      apiKey,
      CHANGE_REVALIDATE_SECONDS
    );
    Object.assign(merged.rates, fluctuation.rates ?? {});

    if (Object.keys(merged.rates).length) {
      return merged;
    }
  } catch {
    // Fall through to batched fallback below.
  }

  // Fallback: batches of 3.
  const batches = [];
  for (let i = 0; i < symbols.length; i += BATCH_SIZE) {
    batches.push(symbols.slice(i, i + BATCH_SIZE));
  }

  for (const batch of batches) {
    try {
      const symbolQuery = batch.map(encodeURIComponent).join(",");
      const fluctuation = await commodityPriceFetch(
        `/rates/fluctuation?symbols=${symbolQuery}&startDate=${startDate}&endDate=${endDate}`,
        apiKey,
        CHANGE_REVALIDATE_SECONDS
      );
      Object.assign(merged.rates, fluctuation.rates ?? {});
    } catch {
      // Fluctuation is optional — latest prices still display without change %
    }
  }

  return merged;
}

export async function fetchHeroCommodityPrices(apiKey) {
  const symbols = HERO_COMMODITIES.map((item) => item.symbol);

  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - 7);

  const [latest, fluctuation] = await Promise.all([
    fetchLatestRatesBatched(apiKey, symbols),
    fetchFluctuationBatched(
      apiKey,
      symbols,
      formatDate(startDate),
      formatDate(endDate)
    ).catch(() => ({ rates: {} })),
  ]);

  const metadata = getMetadata(latest);

  const commodities = HERO_COMMODITIES.map((item) => {
    const rate = latest.rates?.[item.symbol];
    const meta = metadata[item.symbol] ?? {};
    const { price, unit } = formatCommodityPrice(rate, meta);
    const changePercent = fluctuation?.rates?.[item.symbol]?.changePercent ?? 0;

    return {
      name: item.name,
      category: item.category,
      price,
      unit,
      change: formatChangePercent(changePercent),
      hasRate: rate != null,
    };
  }).filter((item) => item.hasRate);

  if (!commodities.length) {
    throw new Error("No commodity rates returned from CommodityPriceAPI");
  }

  return {
    commodities: commodities.map(({ hasRate, ...item }) => item),
    updatedAt: latest.timestamp
      ? new Date(latest.timestamp * 1000).toISOString()
      : new Date().toISOString(),
  };
}
