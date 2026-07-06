"use client";

import { motion } from "framer-motion";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";
import { pillars } from "./ourStoryData";

const StoryPillars = () => {
  return (
    <section className="rounded-3xl bg-[#0f3d2e] px-8 py-14 phone:px-5 phone:py-10">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
          What Drives Us
        </p>
        <h2 className="section-header mt-3 text-white">
          Principles Behind the Platform
        </h2>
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
        className="mx-auto grid max-w-6xl grid-cols-2 gap-5 tab-m:grid-cols-1"
      >
        {pillars.map((pillar, index) => (
          <motion.article
            key={pillar.title}
            variants={cardReveal(index * 0.06)}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm phone:p-5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/20 text-xl text-secondary">
              <i className={`fi ${pillar.icon}`} aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/75">
              {pillar.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default StoryPillars;
