"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const subsidiaries = [
  {
    name: "Cardinal Energies",
    logo: assets.cardinal_energies_logo,
    desc: "Sustainable energy solutions and innovation across the energy value chain.",
  },
  {
    name: "Cardinal Torch UK",
    logo: assets.logo_black,
    desc: "A London-based trade intermediary and procurement company connecting Sub-Saharan African and European commodity markets.",
  },
];

const Subsidiary = () => {
  return (
    <section id="subsidiary" className="scroll-mt-28">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Group Structure
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">Our Subsidiaries</h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 grid grid-cols-2 gap-6 tab-m:grid-cols-1"
      >
        {subsidiaries.map((item, index) => (
          <motion.div
            key={item.name}
            variants={cardReveal(index * 0.08)}
            className="flex flex-col items-center rounded-2xl border border-[#0f3d2e]/10 bg-white px-8 py-10 text-center shadow-[0_12px_30px_rgba(15,61,46,0.08)] phone:px-5 phone:py-8"
          >
            <Image
              src={item.logo}
              alt={item.name}
              className="h-16 w-auto object-contain phone:h-12"
            />
            <h3 className="mt-6 text-lg font-bold text-[#0f3d2e]">{item.name}</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={revealUp(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-8 text-center"
      >
        <Link
          href="/about-us/subsidiary"
          className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
        >
          View All Subsidiaries
          <i className="fi fi-rr-arrow-small-right" aria-hidden />
        </Link>
      </motion.div>
    </section>
  );
};

export default Subsidiary;
