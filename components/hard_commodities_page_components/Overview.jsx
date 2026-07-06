"use client";

import { motion } from "framer-motion";
import {
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const SectionLabel = ({ children }) => (
  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
    {children}
  </p>
);

const Overview = () => {
  return (
    <section className="bg-white px-[5vw] py-20 phone:py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-5xl text-left"
      >
        <motion.div variants={revealUp(0)}>
          <SectionLabel>Overview</SectionLabel>
        </motion.div>

        <motion.h2
          variants={revealUp(0)}
          className="page-header-title mt-4 leading-snug text-[#0f3d2e]"
        >
          Powering Global Industries with <span className="block">Premium Hard Commodities</span> 
        </motion.h2>

        <motion.p
          variants={revealUp(0)}
          className="mt-6 text-sm leading-7 text-slate-600"
        >
          We operate at the intersection of traditional commodity trading and
          modern financial technology. Our hard commodities trading desk connects
          refineries, manufacturers, institutional buyers, and investors
          worldwide.
        </motion.p>

        <motion.p
          variants={revealUp(0)}
          className="mt-4 text-sm leading-7 text-slate-600"
        >
          Specializing in precious metals (gold, silver, platinum, palladium) and
          industrial metals (copper, aluminum, zinc, nickel), we maintain the
          highest standards of quality assurance, provenance tracking, and
          compliance with international standards including LBMA and LME.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Overview;
