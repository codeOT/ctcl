"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "@node_modules/next/navigation";

export const FaceBookPixelEvents = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    import("react-facebook-pixel")
      .then((x) => x.default)
      .then((ReactPixel) => {
        ReactPixel.revokeConsent();
        ReactPixel.init("1797330097725597");
        ReactPixel.pageView();
      });
  }, [pathname, searchParams]);
};
