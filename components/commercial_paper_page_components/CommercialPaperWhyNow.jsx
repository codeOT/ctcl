"use client";

import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import { whyNow } from "./commercialPaperData";

const CommercialPaperWhyNow = () => {
  return (
    <section className="rounded-3xl bg-[#0f3d2e] px-8 py-12 phone:px-5 phone:py-8">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl"
      >
        <h2 className="section-header text-white">{whyNow.title}</h2>
        <ReadMoreContent
          paragraphs={whyNow.paragraphs}
          previewCount={1}
          className="mt-8"
          paragraphClassName="text-sm leading-7 text-white/85 phone:leading-6"
          light
        />
      </motion.div>
    </section>
  );
};

export default CommercialPaperWhyNow;
