"use client";

import { motion } from "framer-motion";
import { shippingTerms } from "./hardCommoditiesData";
import {
  cardReveal,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const ShippingTerms = () => {
  return (
    <section className="bg-white px-[5vw] py-20 phone:py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-7xl"
      >
        <div className="mb-12 text-center">
          <motion.p
            variants={revealUp(0)}
            className="text-xs font-bold uppercase tracking-[0.2em] text-primary"
          >
            Shipping Terms
          </motion.p>
          <motion.h2
            variants={revealUp(0)}
            className="page-header-title mt-3 text-[#0f3d2e]"
          >
            Flexible Delivery Options
          </motion.h2>
        </div>

        <div className="grid grid-cols-4 gap-5 tab:grid-cols-2 phone:grid-cols-1">
          {shippingTerms.map((term, index) => (
            <motion.article
              key={term.acronym}
              variants={cardReveal(0)}
              className={`flex flex-col rounded-2xl p-6 ${
                term.featured
                  ? "bg-[#0f3d2e] text-white shadow-[0_16px_40px_rgba(15,61,46,0.2)]"
                  : "border border-slate-100 bg-[#f5f5f1]"
              }`}
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                  term.featured
                    ? "bg-secondary text-[#0f3d2e]"
                    : "bg-primary/10 text-primary"
                }`}
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{term.acronym}</h3>
              <p
                className={`mt-1 text-xs font-semibold uppercase tracking-wide ${
                  term.featured ? "text-white/70" : "text-slate-500"
                }`}
              >
                {term.title}
              </p>
              <p
                className={`mt-4 flex-1 text-sm leading-6 ${
                  term.featured ? "text-white/75" : "text-slate-600"
                }`}
              >
                {term.description}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ShippingTerms;
