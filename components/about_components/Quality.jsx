"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealLeft, revealRight, viewportOnce } from "@utils/homeAnimations";

const Quality = () => {
  return (
    <section className="grid grid-cols-2 items-center gap-12 tab-m:grid-cols-1 tab-m:gap-8">
      <motion.div
        variants={revealLeft(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative"
      >
        <div className="overflow-hidden rounded-3xl bg-[#eef4ea] p-8 phone:p-5">
          <Image
            src={assets.quality_illustration}
            alt="Quality assurance"
            className="mx-auto h-auto w-[85%]"
          />
        </div>
      </motion.div>

      <motion.div
        variants={revealRight(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Quality Assurance
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
          Food Safety at Every Stage
        </h2>
        <motion.div
          variants={lineGrow(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 h-1 w-14 origin-left bg-secondary"
        />
        <p className="mt-5 text-sm leading-7 text-slate-600">
          We take food safety very seriously, which is why we implement a
          critical control points (CCP) system designed to identify and prevent
          potential hazards in our production processes.
        </p>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          The CCP system identifies critical control points across processing,
          storage, packaging, and logistics — with controls to ensure each point
          is monitored and managed effectively for customer health and safety.
        </p>
      </motion.div>
    </section>
  );
};

export default Quality;
