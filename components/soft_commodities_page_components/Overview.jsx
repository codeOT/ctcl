"use client";

import { motion } from "framer-motion";
import {
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const SectionLabel = ({ children }) => (
  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
    {children}
  </p>
);

const Overview = () => {
  return (
    <section className="bg-white px-[5vw] py-20 phone:py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-5xl text-left"
      >
        <motion.div variants={revealUp(0)}>
          <SectionLabel>Overview</SectionLabel>
        </motion.div>

        <motion.h2
          variants={revealUp(0)}
          className="page-header-title mt-4 leading-snug text-[#0f3d2e]"
        >
          Delivering Soft Commodity Trade Solutions to{" "}
          <span className="block">Empower Global Markets</span>
        </motion.h2>

        <motion.p
          variants={revealUp(0)}
          className="mt-6 text-sm leading-7 text-justify text-slate-600"
        >
          We operate across the full agricultural value chain — from plantation
          and sourcing through processing, storage, and export. Our soft
          commodities trade desk connects producers, processors, and buyers with
          high-quality sesame, cocoa, cashews, coffee, and soya.
        </motion.p>

        <motion.p
          variants={revealUp(0)}
          className="mt-4 text-sm leading-7 text-slate-600"
        >
          With a focus on transparency and traceability, we streamline
          transactions and ensure reliable supply chains. Supported by robust
          export capacity — including up to 120 metric tons of sesame per month
          — we cater to bulk orders and tailored solutions, delivering quality,
          consistency, and timely delivery to meet the demands of global
          markets.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Overview;
