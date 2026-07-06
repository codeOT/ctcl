"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { revealUp, viewportOnce } from "@utils/homeAnimations";

const StoryCta = () => {
  return (
    <section className="rounded-3xl border border-[#0f3d2e]/10 bg-white px-8 py-12 shadow-[0_16px_40px_rgba(15,61,46,0.08)] phone:px-5 phone:py-8">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-wrap items-center justify-between gap-6"
      >
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold text-[#0f3d2e] phone:text-xl">
            Continue Exploring Cardinal Torch
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Meet the people behind our mission, explore our subsidiaries, or
            discover how we deliver end-to-end commodity solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/about-us/team"
            className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
          >
            Our Team
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
          <Link
            href="/about-us/subsidiary"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
          >
            Subsidiaries
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
          >
            Our Services
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default StoryCta;
