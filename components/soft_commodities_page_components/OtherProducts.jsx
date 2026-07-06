"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { otherProducts } from "./softCommoditiesData";
import {
  cardReveal,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const OtherProducts = () => {
  return (
    <section className="bg-white px-[5vw] py-20 phone:py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-7xl"
      >
        <motion.p
          variants={revealUp(0)}
          className="text-xs font-bold uppercase tracking-[0.2em] text-primary"
        >
          Also Available
        </motion.p>
        <motion.h2
          variants={revealUp(0)}
          className="page-header-title mt-3 text-[#0f3d2e]"
        >
          More Soft Commodities
        </motion.h2>

        <div className="mt-8 grid grid-cols-4 gap-4 tab:grid-cols-2 phone:grid-cols-1 phone:gap-6">
          {otherProducts.map((product) => (
            <motion.article
              key={product.name}
              variants={cardReveal(0)}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-[#fafafa]"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={assets[product.imgKey]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="flex flex-col gap-2 p-4">
                <h3 className="text-sm font-bold text-[#0f3d2e]">
                  {product.name}
                </h3>
                <p className="text-xs leading-5 text-slate-600">{product.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={revealUp(0.1)}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-secondary/30 bg-secondary/10 px-8 py-6 phone:px-5"
        >
          <p className="text-sm font-semibold text-[#0f3d2e]">
            Looking for hard commodities? Explore our metals trade desk.
          </p>
          <Link
            href="/services/hard-commodities"
            className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
          >
            Hard Commodities
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default OtherProducts;
