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

const stats = [
  { value: "2020", label: "Year Established" },
  { value: "1000MT+", label: "Cashew Export Capacity" },
  { value: "5000MT", label: "Cocoa Beans Per Annum" },
  { value: "End-to-End", label: "Value Chain Coverage" },
];

const Overview = () => {
  return (
    <section className="relative">
      <Image
        src={assets.maize_bg_illustration}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-16 top-8 h-44 w-64 select-none opacity-40 phone:hidden"
      />

      <div className="grid grid-cols-2 items-center gap-12 tab-m:grid-cols-1 tab-m:gap-8">
        <motion.div
          variants={revealUp(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Our Story
          </p>
          <h2 className="section-header mt-3 text-[#0f3d2e]">
            Building Africa&apos;s Commodity Future
          </h2>
          <motion.div
            variants={lineGrow(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-4 h-1 w-16 origin-left bg-secondary"
          />
          <p className="mt-6 text-lg font-medium leading-8 text-[#0f3d2e] phone:text-base phone:leading-7">
            We leverage ethical local collaborations to meet the increasing demand
            for Africa-sourced agricultural commodities in the global market.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            <span className="font-semibold text-[#0f3d2e]">
              Cardinal Torch Company Limited
            </span>{" "}
            was established in 2020 with the objective of transforming the
            commodity and agricultural trading sector in Nigeria and Africa. We
            engage in large-scale commodity trading and processing of semi and
            finished agricultural commodities — enhancing efficiency,
            productivity, and sustainability across export and local consumption.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Our offerings span the entire value chain from plantation to
            production, processing, exports and distribution. Our primary
            products are Cocoa and Cashews (semi-processed and table-ready
            brands), with growing capacity across West Africa.
          </p>
        </motion.div>

        <motion.div
          variants={revealUp(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(15,61,46,0.18)]">
            <Image
              src={assets.hero_img_2}
              alt="Cardinal Torch operations"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/50 to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute -bottom-6 -left-6 rounded-2xl bg-secondary px-6 py-4 shadow-lg phone:-bottom-4 phone:-left-2 phone:px-4 phone:py-3"
          >
            <p className="text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
              Since 2020
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0f3d2e]/80">
              Commodity Excellence
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid grid-cols-4 gap-4 tab-m:grid-cols-2 phone:grid-cols-2"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={cardReveal(index * 0.06)}
            className="rounded-2xl border border-[#0f3d2e]/10 bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(15,61,46,0.06)]"
          >
            <p className="text-2xl font-bold text-[#0f3d2e] phone:text-xl">
              {stat.value}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Overview;
