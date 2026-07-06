"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const stakeholders = [
  {
    title: "Farmers",
    desc: "Improved standard of living through better output, fair compensation, and long-term sourcing partnerships.",
  },
  {
    title: "Local Communities",
    desc: "Direct and indirect employment opportunities, plus corporate social responsibility in our areas of operation.",
  },
  {
    title: "Investors",
    desc: "Profitable returns for stakeholders and a business model designed to deliver measurable social and economic impact.",
  },
];

const Network = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0f3d2e] px-8 py-12 phone:px-5 phone:py-8">
      <Image
        src={assets.cocoa_bg_illustration}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-12 top-8 h-44 w-64 select-none opacity-20"
      />

      <div className="relative z-[1] grid grid-cols-2 items-start gap-12 tab-m:grid-cols-1 tab-m:gap-8">
        <motion.div
          variants={revealUp(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
            Our Network
          </p>
          <blockquote className="mt-4 text-2xl font-bold leading-snug text-white phone:text-xl">
            &ldquo;We have a strong network of partners within and outside the
            continent.&rdquo;
          </blockquote>
          <motion.div
            variants={lineGrow(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-5 h-1 w-16 origin-left bg-secondary"
          />
          <p className="mt-5 text-sm leading-7 text-white/80">
            We leverage ethical local collaborations to meet the increasing demand
            for Africa-sourced agricultural commodities in the global market. Our
            services cover the entire commodity value chain — sourcing,
            processing, local supplies, and exports.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-4"
        >
          {stakeholders.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardReveal(index * 0.08)}
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-sm phone:px-4"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-secondary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/85">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Network;
