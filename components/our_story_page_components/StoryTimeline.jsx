"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { lineGrow, revealUp, viewportOnce } from "@utils/homeAnimations";
import { timeline } from "./ourStoryData";

const StoryTimeline = () => {
  return (
    <section className="relative">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Our Journey
        </p>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
      </motion.div>

      <div className="relative mx-auto max-w-5xl">
        <div
          className="absolute bottom-0 left-8 top-0 w-0.5 bg-[#0f3d2e]/15 phone:left-4"
          aria-hidden
        />

        <ol className="flex flex-col gap-0">
          {timeline.map((item, index) => (
            <motion.li
              key={item.year}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative grid grid-cols-[auto_1fr] gap-8 py-8 pl-4 phone:grid-cols-1 phone:gap-5 phone:py-6"
            >
              <span className="absolute left-8 top-10 z-[1] h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-secondary shadow-md phone:left-4" />

              <div className="flex w-24 shrink-0 flex-col items-center pt-1 phone:w-auto phone:flex-row phone:gap-3">
                <span className="text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
                  {item.year}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center gap-8 rounded-2xl border border-[#0f3d2e]/10 bg-white p-6 shadow-[0_8px_24px_rgba(15,61,46,0.06)] phone:grid-cols-1 phone:gap-5 phone:p-5">
                <p className="text-sm leading-7 text-slate-600 phone:leading-6">
                  {item.description}
                </p>
                <div className="relative h-28 w-40 shrink-0 overflow-hidden rounded-xl phone:h-44 phone:w-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default StoryTimeline;
