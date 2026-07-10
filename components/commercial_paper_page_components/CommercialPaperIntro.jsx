"use client";

import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import {
  commercialPaperAnnouncement,
  aboutCardinalTorch,
  whyCardinalTorch,
  articleImage,
} from "./commercialPaperData";
import CommercialPaperImageBreak from "./CommercialPaperImageBreak";

const CommercialPaperIntro = () => {
  return (
    <section className="space-y-16 phone:space-y-12">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="rounded-3xl border border-[#0f3d2e]/10 bg-white px-8 py-10 phone:px-5 phone:py-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          {commercialPaperAnnouncement.badge}
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e] phone:text-2xl">
          {commercialPaperAnnouncement.title}
        </h2>
        <p className="mt-2 text-sm font-medium text-slate-600">
          {commercialPaperAnnouncement.subtitle}
        </p>
        <p className="mt-4 inline-flex rounded-full bg-secondary/20 px-4 py-2 text-sm font-semibold text-[#0f3d2e]">
          Closes {commercialPaperAnnouncement.closeDate}
        </p>

        <ReadMoreContent
          paragraphs={commercialPaperAnnouncement.paragraphs}
          previewCount={1}
          className="mt-8"
        />
      </motion.div>

      <motion.div
        variants={revealUp(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl"
      >
        <h2 className="section-header text-[#0f3d2e]">{aboutCardinalTorch.title}</h2>
        <ReadMoreContent
          paragraphs={aboutCardinalTorch.paragraphs}
          previewCount={1}
          className="mt-8"
        />
      </motion.div>

      <CommercialPaperImageBreak {...articleImage} />

      <motion.div
        variants={revealUp(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-4xl"
      >
        <h2 className="section-header text-[#0f3d2e]">{whyCardinalTorch.title}</h2>
        <ReadMoreContent
          paragraphs={whyCardinalTorch.paragraphs}
          previewCount={1}
          className="mt-8"
        />
      </motion.div>
    </section>
  );
};

export default CommercialPaperIntro;
