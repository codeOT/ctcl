"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { revealUp, viewportOnce } from "@utils/homeAnimations";

const CompanyProfile = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Cardinal Torch Company Limited Profile 2026.pdf";
    link.download = "CARDINAL TORCH COMPANY PROFILE 2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="bg-[#0f3d2e] px-[5vw] py-14 phone:py-10">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 px-10 py-10 backdrop-blur-sm phone:px-6 phone:py-8"
      >
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
            Company Profile
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white phone:text-xl">
            Download our 2026 Company Profile
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/75">
            Get a comprehensive overview of our operations, products, and growth
            strategy across commodity trade and processing.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={handleDownload}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
          >
            <i className="fi fi-rr-download" aria-hidden />
            Download PDF
          </motion.button>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CompanyProfile;
