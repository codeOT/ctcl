"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealUp } from "@utils/homeAnimations";
import { esgHeadline } from "./esgData";

const EsgHeader = () => {
  return (
    <section className="relative flex min-h-[48vh] w-full items-end overflow-hidden phone:min-h-[40vh]">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={assets.sourcing}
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
        className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/95 via-[#0f3d2e]/65 to-[#0f3d2e]/40"
      />

      <div className="relative z-[1] w-full px-[5vw] pb-14 pt-28 phone:pb-10 phone:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.p
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="text-xs font-medium text-white/70"
          >
            <Link href="/about-us" className="hover:text-white">
              About
            </Link>{" "}
            / ESG
          </motion.p>

          <motion.p
            variants={revealUp(0.06)}
            initial="hidden"
            animate="visible"
            className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90"
          >
            Environment · Social · Governance
          </motion.p>

          <motion.h1
            variants={revealUp(0.12)}
            initial="hidden"
            animate="visible"
            className="page-header-title mt-4 max-w-5xl text-white"
          >
            {esgHeadline}
          </motion.h1>

          <motion.div
            variants={lineGrow(0.28)}
            initial="hidden"
            animate="visible"
            className="mt-6 h-[3px] w-20 origin-left bg-secondary"
          />
        </div>
      </div>
    </section>
  );
};

export default EsgHeader;
