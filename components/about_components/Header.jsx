"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealUp } from "@utils/homeAnimations";

const Header = () => {
  return (
    <section className="relative flex min-h-[52vh] w-full items-end overflow-hidden phone:min-h-[44vh]">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={assets.hand_img}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/95 via-[#0f3d2e]/55 to-[#0f3d2e]/30"
      />

      <div className="relative z-[1] w-full px-[5vw] pb-14 pt-28 phone:pb-10 phone:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.p
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90"
          >
            About Us
          </motion.p>

          <motion.h1
            variants={revealUp(0.1)}
            initial="hidden"
            animate="visible"
            className="page-header-title mt-3 max-w-4xl text-white"
          >
            Commodities Supply, Imagined Differently
          </motion.h1>

          <motion.p
            variants={revealUp(0.18)}
            initial="hidden"
            animate="visible"
            className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 phone:text-sm"
          >
            We specialize in trading agricultural products and developing
            sustainable energy solutions across Africa and global markets.
          </motion.p>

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

export default Header;
