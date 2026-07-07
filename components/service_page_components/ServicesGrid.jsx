"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { services } from "./servicesData";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const ServicesGrid = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="our-services" className="relative scroll-mt-28">
      <Image
        src={assets.maize_bg_illustration}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-16 top-0 h-44 w-64 select-none opacity-30 phone:hidden"
      />

      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Our Services
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          Comprehensive Commodity Solutions
        </h2>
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
        className="mt-12 grid grid-cols-3 gap-6 tab-m:grid-cols-2 phone:grid-cols-1"
      >
        {services.map((service, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.article
              key={service.title}
              variants={cardReveal(index * 0.06)}
              onMouseEnter={() => setActiveIndex(index)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className={`flex min-h-[300px] flex-col overflow-hidden rounded-2xl border phone:min-h-0 ${
                isActive
                  ? "border-slate-400/40 bg-[#0f3d2e] text-white shadow-xl"
                  : "border-[#0f3d2e]/10 bg-white text-[#0f3d2e] shadow-[0_12px_30px_rgba(15,61,46,0.08)]"
              } ${index === services.length - 1 ? "tab-m:col-span-2 phone:col-span-1" : ""}`}
            >
              <div className="relative h-44 w-full shrink-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 transition ${
                    isActive ? "bg-black/20" : "bg-white/10"
                  }`}
                />
                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
                  <Image
                    src={service.icon}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3
                  className={`text-xl font-bold leading-tight ${
                    isActive ? "text-white" : "text-[#0f3d2e]"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-3 flex-1 text-sm leading-6 text-justify ${
                    isActive ? "text-white/90" : "text-slate-600"
                  }`}
                >
                  {service.desc}
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        variants={revealUp(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 text-center"
      >
        <Link
          href="/contact-us"
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0f3d2e] px-6 py-3 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
        >
          Discuss Your Requirements
          <i className="fi fi-rr-arrow-small-right" aria-hidden />
        </Link>
      </motion.div>
    </section>
  );
};

export default ServicesGrid;
