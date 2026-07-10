"use client";

import { motion } from "framer-motion";
import {
  cardReveal,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";
import { financialHighlights } from "./commercialPaperData";

const CommercialPaperHighlights = () => {
  return (
    <section>
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-10 max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Performance
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          Financial Highlights
        </h2>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-3 gap-5 tab:grid-cols-2 phone:grid-cols-1"
      >
        {financialHighlights.map((item, index) => (
          <motion.article
            key={item.label}
            variants={cardReveal(index * 0.05)}
            className={`flex flex-col rounded-2xl p-6 ${
              index === 0
                ? "bg-[#0f3d2e] text-white shadow-[0_16px_40px_rgba(15,61,46,0.2)]"
                : "border border-[#0f3d2e]/10 bg-white"
            }`}
          >
            <p
              className={`text-[10px] font-bold uppercase tracking-[0.15em] ${
                index === 0 ? "text-secondary" : "text-primary"
              }`}
            >
              {item.label}
            </p>
            <p className="mt-3 text-2xl font-bold phone:text-xl">{item.value}</p>
            <p
              className={`mt-3 flex-1 text-sm leading-6 ${
                index === 0 ? "text-white/75" : "text-slate-600"
              }`}
            >
              {item.detail}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default CommercialPaperHighlights;
