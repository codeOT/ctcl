"use client";

import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { lineGrow, revealUp, viewportOnce } from "@utils/homeAnimations";
import { esgLookingAhead } from "./esgData";

const EsgLookingAhead = () => {
  return (
    <section className="mx-auto max-w-4xl">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Forward View
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          {esgLookingAhead.title}
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 h-1 w-16 origin-left bg-secondary"
        />

        <ReadMoreContent
          paragraphs={esgLookingAhead.paragraphs}
          previewCount={1}
          className="mt-8 text-justify"
        />
      </motion.div>
    </section>
  );
};

export default EsgLookingAhead;
