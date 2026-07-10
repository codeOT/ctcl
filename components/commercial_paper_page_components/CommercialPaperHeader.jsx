"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealUp } from "@utils/homeAnimations";
import { commercialPaperHeadline } from "./commercialPaperData";

const CommercialPaperHeader = () => {
  return (
    <section className="relative flex min-h-[52vh] w-full items-end overflow-hidden phone:min-h-[44vh]">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={assets.ctclcp}
          alt=""
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-[#0f3d2e]/80"
      />

      <div className="relative z-[1] w-full px-[5vw] pb-12 pt-28 phone:pb-8 phone:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.span
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0f3d2e]"
          >
            Now Open
          </motion.span>

          <motion.h1
            variants={revealUp(0.1)}
            initial="hidden"
            animate="visible"
            className="page-header-title mt-5 max-w-5xl text-white phone:text-[1.65rem]"
          >
            {commercialPaperHeadline}
          </motion.h1>

          <motion.div
            variants={lineGrow(0.28)}
            initial="hidden"
            animate="visible"
            className="mt-5 h-[3px] w-20 origin-left bg-secondary"
          />
        </div>
      </div>
    </section>
  );
};

export default CommercialPaperHeader;
