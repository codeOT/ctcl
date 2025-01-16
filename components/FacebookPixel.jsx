"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useState, useEffect } from "react";
import * as pixel from "../lib/config/fpixel.js";

const FacebookPixel = () => {
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!loaded) return;

    pixel.pageview();
  }, [loaded, pathname, searchParams]);
  return (
    <div>
      <Script
        id="fb-pixel"
        src="/scripts/pixel.js"
        strategy="afterInteractive"
        onLoad={() => setLoaded(true)}
        data-pixel-id={pixel.FB_PIXEL_ID}
      />
    </div>
  );
};
export default FacebookPixel;
