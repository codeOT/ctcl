"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { marketRates } from "./hardCommoditiesData";
import {
  revealLeft,
  revealRight,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const Pricing = () => {
  return (
    <section className="bg-[#f0f0ec] px-[5vw] py-20 phone:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-12 tab-m:grid-cols-1 tab-m:gap-8">
        <motion.div
          variants={revealLeft(0)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative h-80 w-full overflow-hidden rounded-2xl tab-m:h-64"
        >
          <Image
            src={assets.hc2}
            alt="Premium hard commodities metals"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2
            variants={revealRight(0)}
            className="page-header-title text-[#0f3d2e]"
          >
            Transparent &amp; Competitive Pricing
          </motion.h2>

          <motion.p
            variants={revealUp(0)}
            className="mt-4 text-sm leading-7 text-slate-600"
          >
            Our pricing reflects real-time market rates from major exchanges
            including LBMA (London Bullion Market Association) and LME (London
            Metal Exchange), with competitive margins based on order volume,
            delivery location, and certification requirements.
          </motion.p>

          <motion.p
            variants={revealUp(0)}
            className="mt-6 text-base font-bold text-[#0f3d2e]"
          >
            Market-Aligned Rates
          </motion.p>

          <motion.ul variants={revealUp(0)} className="mt-4 space-y-2">
            {marketRates.map((rate) => (
              <li key={rate.metal} className="text-sm text-slate-700">
                <span className="font-semibold text-[#0f3d2e]">
                  {rate.metal}:
                </span>{" "}
                {rate.price}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={revealUp(0)}
            className="mt-6 text-xs leading-6 text-slate-500"
          >
            Prices are subject to daily market fluctuations and include quality
            certifications, assay reports, and compliance documentation.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
