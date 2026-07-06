"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealLeft, revealRight, viewportOnce } from "@utils/homeAnimations";

const Safety = () => {
  return (
    <section className="grid grid-cols-2 items-center gap-12 tab-m:grid-cols-1 tab-m:gap-8">
      <motion.div
        variants={revealLeft(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="tab-m:order-2"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Health & Safety
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
          People-First Operations
        </h2>
        <motion.div
          variants={lineGrow(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 h-1 w-14 origin-left bg-secondary"
        />
        <p className="mt-5 text-sm leading-7 text-slate-600">
          We prioritize the safety and well-being of our employees, contractors,
          and suppliers. Our Health and Safety process (HSC) is a comprehensive
          program that outlines the measures we take to create a safe working
          environment and prevent accidents, injuries, and illnesses.
        </p>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Our HSC is essential to our business operations and demonstrates our
          commitment to the safety and well-being of everyone in our supply
          chain.
        </p>
      </motion.div>

      <motion.div
        variants={revealRight(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="tab-m:order-1"
      >
        <div className="overflow-hidden rounded-3xl bg-[#eef4ea] p-6 phone:p-4">
          <Image
            src={assets.health_safety_illustration}
            alt="Health and safety measures"
            className="h-auto w-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Safety;
