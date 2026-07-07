"use client";

import { motion } from "framer-motion";
import { services } from "./servicesData";
import { lineGrow, revealUp, viewportOnce } from "@utils/homeAnimations";

const ValueChain = () => {
  return (
    <section className="relative">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Value Chain
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          From Field to Global Market
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
        <p className="mt-5 text-sm leading-7  text-slate-600">
          Our integrated service model covers every stage of the commodity
          journey — ensuring quality, traceability, and timely delivery at each
          step.
        </p>
      </motion.div>

      <div className="relative mt-12">
        <div
          className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[#0f3d2e]/15 tab-m:hidden"
          aria-hidden
        />
        <ol className="grid grid-cols-5 gap-3 tab:grid-cols-2 tab-s:grid-cols-1 tab-m:gap-4">
          {services.map((service, index) => (
            <motion.li
              key={service.title}
              variants={revealUp(index * 0.06)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative flex flex-col items-center text-center tab-m:flex-row tab-m:items-start tab-m:gap-4 tab-m:text-left"
            >
              <span className="relative z-[1] flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0f3d2e] text-sm font-bold text-secondary shadow-md">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mt-4 tab-m:mt-0">
                <h3 className="text-sm font-bold text-[#0f3d2e] phone:text-base">
                  {service.title}
                </h3>
                <p className="mt-1 hidden text-xs leading-5  text-slate-500 tab-m:block">
                  {service.desc.split(".")[0]}.
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ValueChain;
