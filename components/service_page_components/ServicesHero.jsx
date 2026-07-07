"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { heroStats } from "./servicesData";
import { lineGrow, revealRight, revealUp } from "@utils/homeAnimations";

const ServicesHero = () => {
  return (
    <section className="relative min-h-[72vh] overflow-hidden bg-[#0f3d2e] pt-[72px] phone:min-h-[60vh] phone:pb-8">
      <Image
        src={assets.hero_img_2}
        alt=""
        fill
        priority
        className="object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f3d2e]/95 via-[#0f3d2e]/88 to-[#0f3d2e]/75" />

      <div className="relative z-[1] mx-auto grid max-w-7xl grid-cols-2 items-center gap-10 px-[5vw] py-16 tab-m:grid-cols-1 tab-m:py-12">
        <div>
          <motion.p
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90"
          >
            Products & Services
          </motion.p>

          <motion.h1
            variants={revealUp(0.08)}
            initial="hidden"
            animate="visible"
            className="page-header-title mt-3 leading-tight text-white"
          >
            Built for End-to-End Commodity Trade
          </motion.h1>

          <motion.p
            variants={revealUp(0.16)}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-lg text-sm text-justify leading-7 text-white/80"
          >
            We deliver practical commodity services across plantation support,
            storage, processing, supply, and import/export execution — connecting
            African producers to global markets with reliability and integrity.
          </motion.p>

          <motion.div variants={revealUp(0.24)} initial="hidden" animate="visible">
            <Link
              href="#our-services"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
            >
              Explore Services
              <i className="fi fi-rr-arrow-small-right text-base" aria-hidden />
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={revealRight(0.12)}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4 tab-m:mt-2"
        >
          {heroStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={revealUp(0.08 * index)}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                <i className="fi fi-rr-badge-check text-sm" aria-hidden />
              </span>
              <div>
                <p className="text-xl font-bold text-white phone:text-lg">
                  {stat.value}
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        variants={lineGrow(0.35)}
        initial="hidden"
        animate="visible"
        className="absolute bottom-0 left-[5vw] h-[3px] w-24 origin-left bg-secondary"
      />
    </section>
  );
};

export default ServicesHero;
