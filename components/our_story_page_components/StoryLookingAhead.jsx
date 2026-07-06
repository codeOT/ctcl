"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import ReadMoreContent from "@components/ReadMoreContent";
import { lineGrow, revealUp, viewportOnce } from "@utils/homeAnimations";
import { lookingAhead } from "./ourStoryData";
const StoryLookingAhead = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0f3d2e] px-8 py-14 phone:px-5 phone:py-10">
      <Image
        src={assets.cocoa_bg_illustration}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-10 top-6 h-44 w-64 select-none opacity-15"
      />

      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative z-[1] mx-auto max-w-3xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
          Looking Ahead
        </p>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-4 h-1 w-16 origin-center bg-secondary"
        />
        <ReadMoreContent
          paragraphs={[lookingAhead]}
          paragraphClassName="text-lg leading-8 text-white/90 phone:text-base phone:leading-7"
          light
          className="mt-8"
        />
      </motion.div>
    </section>
  );
};

export default StoryLookingAhead;
