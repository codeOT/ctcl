"use client";

import { motion } from "framer-motion";
import { metals } from "./hardCommoditiesData";
import {
  cardReveal,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const CommoditiesGrid = () => {
  return (
    <section className="bg-white px-[5vw] pb-20 phone:pb-14">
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
            Our Commodities
          </motion.p>
          <motion.h2
            variants={revealUp(0)}
            className="page-header-title mt-3 text-[#0f3d2e]"
          >
            Premium Metals Portfolio
          </motion.h2>
          <motion.p
            variants={revealUp(0)}
            className="mx-auto mt-3 max-w-xl text-sm text-slate-600"
          >
            Industry-leading quality standards across precious and industrial
            metals
          </motion.p>
        </div>

        <div className="grid grid-cols-3 gap-5 tab:grid-cols-2 phone:grid-cols-1">
          {metals.map((metal) => (
            <motion.article
              key={metal.name}
              variants={cardReveal(0)}
              className={`flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 ${
                metal.featured
                  ? "bg-[#0f3d2e] text-white shadow-[0_16px_40px_rgba(15,61,46,0.25)]"
                  : "border border-slate-100 bg-[#f5f5f1] text-slate-800"
              }`}
            >
              <p
                className={`text-[10px] font-bold uppercase tracking-[0.15em] ${
                  metal.featured ? "text-secondary" : "text-primary"
                }`}
              >
                {metal.grade}
              </p>
              <h3 className="mt-2 text-xl font-bold">{metal.name}</h3>
              <p
                className={`mt-3 flex-1 text-sm leading-6 ${
                  metal.featured ? "text-white/75" : "text-slate-600"
                }`}
              >
                {metal.description}
              </p>
              <p
                className={`mt-5 text-sm font-bold ${
                  metal.featured ? "text-secondary" : "text-[#0f3d2e]"
                }`}
              >
                {metal.price}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CommoditiesGrid;
