"use client";

import { motion } from "framer-motion";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";
import { esgPriorities } from "./esgData";

const EsgPriorities = () => {
  return (
    <section>
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Focus Areas
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">Our ESG Priorities</h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-3 gap-4 tab-m:grid-cols-2 phone:grid-cols-1"
      >
        {esgPriorities.map((priority, index) => (
          <motion.article
            key={priority.title}
            variants={cardReveal(index * 0.05)}
            className="rounded-2xl border border-[#0f3d2e]/10 bg-white p-6 shadow-[0_8px_24px_rgba(15,61,46,0.06)] phone:p-5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20 text-xs font-bold text-[#0f3d2e]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#0f3d2e]">
              {priority.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {priority.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default EsgPriorities;
