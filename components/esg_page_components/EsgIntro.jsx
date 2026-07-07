"use client";

import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import { esgOpening, esgPhilosophy } from "./esgData";

const EsgIntro = () => {
  return (
    <section className="space-y-16 phone:space-y-12">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl text-justify"
      >
        <ReadMoreContent
          paragraphs={[esgOpening]}
          paragraphClassName="text-lg font-medium leading-8 text-[#0f3d2e] phone:text-base phone:leading-7"
        />
      </motion.div>

      <motion.div
        variants={revealUp(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl"
      >
        <h2 className="section-header text-[#0f3d2e]">{esgPhilosophy.title}</h2>
        <ReadMoreContent
          paragraphs={esgPhilosophy.paragraphs}
          previewCount={1}
          className="mt-8"
        />
      </motion.div>
    </section>
  );
};

export default EsgIntro;
