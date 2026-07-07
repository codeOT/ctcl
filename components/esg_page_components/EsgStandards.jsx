"use client";

import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { lineGrow, revealUp, viewportOnce } from "@utils/homeAnimations";
import { esgStandards } from "./esgData";

const EsgStandards = () => {
  return (
    <section className="rounded-3xl bg-[#0f3d2e] px-8 py-14 phone:px-5 phone:py-10">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
          Global Frameworks
        </p>
        <h2 className="mt-3 text-3xl font-bold text-white phone:text-2xl">
          {esgStandards.title}
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 h-1 w-16 origin-left bg-secondary"
        />

        <ReadMoreContent
          paragraphs={esgStandards.paragraphs}
          previewCount={1}
          className="mt-8 text-justify"
          paragraphClassName="text-sm leading-7 text-white/80 phone:leading-6"
          light
        />

        <ul className="mt-10 flex flex-wrap gap-3">
          {esgStandards.frameworks.map((framework) => (
            <li
              key={framework}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90"
            >
              {framework}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};

export default EsgStandards;
