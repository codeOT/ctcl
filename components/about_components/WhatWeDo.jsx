"use client";

import { motion } from "framer-motion";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const pillars = [
  {
    title: "Global Trade",
    desc: "From raw cocoa beans to finished cashew products, we deliver goods to customers worldwide in a timely and cost-effective manner.",
    icon: "fi-rr-globe",
  },
  {
    title: "Value Addition",
    desc: "As a responsible operator in the commodities trade space, we process products into semi-processed and table-ready brands.",
    icon: "fi-rr-diamond",
  },
  {
    title: "Partnerships",
    desc: "We build ethical collaborations with farmers, cooperatives, and international buyers to strengthen supply reliability and market access.",
    icon: "fi-rr-handshake",
  },
  {
    title: "Cooperative",
    desc: "Cardinal Torch Cooperative provides a platform for members to collaborate on commodity processing and export contracts and share trade proceeds.",
    icon: "fi-rr-users",
  },
];

const WhatWeDo = () => {
  return (
    <section className="relative">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          What We Do
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          Full-Stack Commodity Operations
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
        <p className="mt-5 text-sm leading-7 text-slate-600">
          From sourcing and processing to distribution and export, we operate
          across every stage of the agricultural commodity value chain.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-2 gap-5 tab-m:grid-cols-1"
      >
        {pillars.map((pillar, index) => (
          <motion.article
            key={pillar.title}
            variants={cardReveal(index * 0.06)}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group rounded-2xl border border-[#0f3d2e]/10 bg-white p-7 shadow-[0_12px_30px_rgba(15,61,46,0.08)] phone:p-5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d9e5d1] text-xl text-[#0f3d2e] transition group-hover:bg-[#0f3d2e] group-hover:text-secondary">
              <i className={`fi ${pillar.icon}`} aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#0f3d2e]">
              {pillar.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {pillar.desc}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default WhatWeDo;
