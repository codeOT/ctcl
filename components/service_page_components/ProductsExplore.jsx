"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { products } from "./servicesData";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const ProductsExplore = () => {
  return (
    <section id="explore-products" className="relative scroll-mt-28">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Product Lines
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          Explore Our Commodities
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
        <p className="mt-5 text-sm leading-7 text-slate-600">
          Ready to source quality commodities for your next market cycle? Browse
          our hard and soft commodity trade desks.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 grid grid-cols-2 gap-6 tab-m:grid-cols-1"
      >
        {products.map((product, index) => (
          <motion.article
            key={product.title}
            variants={cardReveal(index * 0.08)}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group overflow-hidden rounded-3xl border border-[#0f3d2e]/10 bg-white shadow-[0_16px_40px_rgba(15,61,46,0.1)]"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/80 via-[#0f3d2e]/30 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-secondary/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0f3d2e]">
                {product.tag}
              </span>
              <h3 className="absolute bottom-5 left-5 text-2xl font-bold text-white phone:text-xl">
                {product.title}
              </h3>
            </div>

            <div className="flex flex-col gap-4 p-6">
              <p className="text-sm leading-7 text-slate-600">{product.desc}</p>
              <Link
                href={product.href}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
              >
                View {product.title}
                <i className="fi fi-rr-arrow-small-right" aria-hidden />
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <motion.div
        variants={revealUp(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-secondary/30 bg-secondary/10 px-8 py-6 phone:px-5"
      >
        <p className="text-sm font-semibold text-[#0f3d2e]">
          Need a custom sourcing or processing arrangement?
        </p>
        <Link
          href="/contact-us"
          className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
        >
          Get in Touch
          <i className="fi fi-rr-arrow-small-right" aria-hidden />
        </Link>
      </motion.div>
    </section>
  );
};

export default ProductsExplore;
