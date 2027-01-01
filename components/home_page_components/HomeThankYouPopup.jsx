"use client";

import { assets } from "@assets/assets";
import Image from "next/image";
import { useEffect, useState } from "react";

const HomeThankYouPopup = () => {
  const [open, setOpen] = useState(true);

  const close = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("home-thank-you-closed"));
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (!open) return null;

  return (
    <div
      id="home-thank-you-popup"
      role="dialog"
      aria-modal="true"
      aria-label="End of year thank you note"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 px-4 py-6"
      onClick={close}
    >
      <div
        className="relative max-h-[92vh] max-w-[min(92vw,440px)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close thank you note"
          onClick={close}
          className="absolute -right-2 -top-2 z-[1] flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0f3d2e] shadow-lg transition hover:bg-secondary"
        >
          <i className="fi fi-rr-cross-small text-xl leading-none" />
        </button>
        <Image
          src={assets.endOfYearThankYou}
          alt="End of Year Note. Thank you from David Olurin, Group Chief Executive Officer."
          priority
          className="h-auto max-h-[92vh] w-full rounded-lg object-contain shadow-2xl"
        />
      </div>
    </div>
  );
};

export default HomeThankYouPopup;
