"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { revealUp } from "@utils/homeAnimations";

const REFRESH_MS = 20 * 60 * 1000; // 20 minutes

const HeroCommodityPrices = () => {
  const [commodities, setCommodities] = useState([]);
  const [status, setStatus] = useState("loading");

  const fetchPrices = useCallback(async () => {
    try {
      const response = await fetch("/api/commodity-prices");
      const data = await response.json();

      if (!response.ok) {
        console.error("Commodity prices API error:", data?.error);
        setStatus("error");
        return;
      }

      if (!data?.commodities?.length) {
        setStatus("error");
        return;
      }

      setCommodities(data.commodities);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, REFRESH_MS);
    return () => clearInterval(interval);
  }, [fetchPrices]);

  if (status === "error") {
    return null;
  }

  const tickerItems =
    commodities.length > 0 ? [...commodities, ...commodities] : [];

  return (
    <motion.div
      variants={revealUp(0.55)}
      initial="hidden"
      animate="visible"
      className="hero-commodities absolute bottom-5 left-0 z-[2] w-full px-[3vw] phone:bottom-3 phone:px-3"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
        <div className="flex items-stretch">
          <div className="flex shrink-0 flex-col justify-center gap-1 border-r border-white/15 bg-[#0f3d2e]/75 px-4 py-3 phone:px-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white phone:text-[9px]">
                {status === "loading" ? "Loading" : "Live"}
              </p>
            </div>
            <p className="whitespace-nowrap text-xs font-medium text-white/80 phone:hidden">
              Market Prices
            </p>
          </div>

          <div className="relative flex-1 overflow-hidden">
            {status === "loading" ? (
              <ul className="flex items-center gap-3 py-3 pl-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <li
                    key={index}
                    className="h-10 w-44 shrink-0 animate-pulse rounded-xl bg-black/20"
                  />
                ))}
              </ul>
            ) : (
              <ul className="hero-commodity-carousel flex w-max items-center gap-3 py-3 pl-3">
                {tickerItems.map((item, index) => {
                  const isUp = item.change.startsWith("+");
                  const isDown = item.change.startsWith("-");

                  return (
                    <li
                      key={`${item.name}-${index}`}
                      aria-hidden={index >= commodities.length}
                      className="flex shrink-0 items-center gap-3 rounded-xl border border-white/15 bg-black/20 px-4 py-2 phone:gap-2 phone:px-3"
                    >
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                          item.category === "Soft"
                            ? "bg-secondary/25 text-secondary"
                            : "bg-white/15 text-white/90"
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="whitespace-nowrap text-sm font-semibold text-white phone:text-xs">
                        {item.name}
                      </span>
                      <span className="whitespace-nowrap text-sm font-bold text-white phone:text-xs">
                        {item.price}
                        <span className="ml-0.5 text-[10px] font-normal text-white/60">
                          {item.unit}
                        </span>
                      </span>
                      <span
                        className={`flex items-center gap-0.5 whitespace-nowrap text-xs font-semibold ${
                          isUp
                            ? "text-emerald-300"
                            : isDown
                              ? "text-rose-300"
                              : "text-white/70"
                        }`}
                      >
                        {isUp && (
                          <i className="fi fi-rr-arrow-small-up text-[10px]" />
                        )}
                        {isDown && (
                          <i className="fi fi-rr-arrow-small-down text-[10px]" />
                        )}
                        {item.change}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroCommodityPrices;
