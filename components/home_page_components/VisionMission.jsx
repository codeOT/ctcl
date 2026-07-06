"use client";
import { assets } from "@assets/assets";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  lineGrow,
  revealLeft,
  revealRight,
  revealScale,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const VisionMission = () => {
  const attributes = [
    {
      title: "Vision",
      desc: "To become the leading commodities trading company in Africa, changing the way trading is done by bringing into play our innovative approach and leveraging relationships and our expertise.",
    },
    {
      title: "Mission",
      desc: "To always deliver the highest quality commodities to local and international markets -while offering innovation-fueled services to all our stakeholders.",
    },
    {
      title: "Company Value",
      desc: "We are committed to always ensuring Excellence & Total Quality, Maintaining Cost leadership, People-first Oriented and Innovation Driven.",
    },
  ];

  return (
    <section className="relative w-full overflow-visible">
      <Image
        src={assets.cocoa_bg_illustration}
        alt=""
        aria-hidden
        priority
        className="pointer-events-none absolute right-4 -top-36 z-20 h-44 w-64 select-none opacity-50 phone:right-2 phone:top-2 phone:h-28 phone:w-36"
      />

      <div className="grid min-h-0 grid-cols-2 tab-m:grid-cols-1">
        <motion.div
          variants={revealScale(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative min-h-[380px] tab-m:min-h-[280px] phone:min-h-[240px]"
        >
          <motion.div
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={assets.vission_mission_pic}
              alt="Cardinal Torch team in the field"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-[#0f3d2e] tab-m:hidden" />
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-0 left-[35%] h-24 w-40 -translate-x-1/2 bg-gradient-to-t from-secondary/50 to-transparent blur-2xl"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative flex flex-col justify-center gap-8 bg-[#0f3d2e] px-10 py-10 tab-m:gap-6 tab-m:px-6 tab-m:py-8 phone:px-5 phone:py-6"
        >
          <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-32 bg-gradient-to-tr from-secondary/25 to-transparent blur-xl tab-m:hidden" />

          {attributes.map((attribute, index) => (
            <motion.div
              key={attribute.title}
              variants={index % 2 === 0 ? revealLeft(0.1) : revealRight(0.1)}
              whileHover={{ x: 8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative z-[1]"
            >
              <div className="mb-3 flex items-center gap-3">
                <motion.span
                  initial={{ rotate: -180, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ ...{ type: "spring", stiffness: 120, damping: 14 }, delay: 0.1 + index * 0.1 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center text-secondary"
                >
                  <i className="fi fi-rr-target text-xl leading-none" aria-hidden />
                </motion.span>
                <h2 className="text-lg font-bold uppercase tracking-wide text-white">
                  {attribute.title}
                </h2>
              </div>
              <motion.div
                variants={lineGrow(0.05 + index * 0.08)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mb-3 h-0.5 w-16 origin-left bg-secondary"
              />
              <p className="max-w-xl font-serif text-[15px] leading-7 text-white/95 phone:text-sm phone:leading-6">
                {attribute.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;
