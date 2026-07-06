"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { heroStats } from "./hardCommoditiesData";
import { lineGrow, revealLeft, revealRight, revealUp } from "@utils/homeAnimations";

const Hero = () => {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-[#0f3d2e] pt-[72px] phone:min-h-[60vh] phone:pb-8">
      <Image
        src={assets.hc}
        alt=""
        fill
        priority
        className="object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f3d2e]/95 via-[#0f3d2e]/85 to-[#0f3d2e]/70" />

      <div className="relative z-[1] mx-auto grid max-w-7xl grid-cols-2 items-center gap-10 px-[5vw] py-16 tab-m:grid-cols-1 tab-m:py-12">
        <div>
          <motion.h1
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="page-header-title font-bold leading-tight text-white"
          >
            Hard Commodities
            <br />
            Trade Desk.
          </motion.h1>

          <motion.p
            variants={revealUp(0.12)}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-lg text-sm leading-7 text-white/80 phone:text-sm"
          >
            Your gateway to premium metals trading. We facilitate secure
            transactions in gold, silver, copper, and other precious metals with
            unmatched expertise, transparent pricing, and global delivery
            capabilities across five continents.
          </motion.p>

          <motion.div variants={revealUp(0.24)} initial="hidden" animate="visible">
            <Link
              href="/contact-us"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
            >
              Start Trading
              <i className="fi fi-rr-arrow-small-right text-base" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={revealRight(0.15)}
          initial="hidden"
          animate="visible"
          className="relative flex flex-col gap-5 tab-m:mt-4"
        >
          <div className="pointer-events-none absolute -right-4 top-1/2 hidden h-48 w-48 -translate-y-1/2 opacity-30 lg:block">
            <div className="flex h-full items-end justify-center gap-2">
              {[40, 65, 50, 80, 55].map((h, i) => (
                <div
                  key={i}
                  className="w-5 rounded-t bg-primary/60"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {heroStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={revealUp(0.1 * index)}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
                <i className="fi fi-rr-badge-check text-sm" />
              </span>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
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

export default Hero;
