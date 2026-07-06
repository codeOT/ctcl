"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealLeft, revealRight, viewportOnce } from "@utils/homeAnimations";
import { storyIntro } from "./ourStoryData";

const StoryIntro = () => {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={assets.maize_bg_illustration}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-12 top-0 h-44 w-64 select-none opacity-30 phone:hidden"
      />

      <div className="grid grid-cols-5 items-start gap-12 tab-m:grid-cols-1 tab-m:gap-10">
        <motion.div
          variants={revealLeft(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="col-span-3 tab-m:col-span-1 [&_p:first-child]:text-lg [&_p:first-child]:font-medium [&_p:first-child]:text-[#0f3d2e] phone:[&_p:first-child]:text-base"
        >
          <ReadMoreContent paragraphs={storyIntro} previewCount={1} />
        </motion.div>
        <motion.div
          variants={revealRight(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="col-span-2 tab-m:col-span-1"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(15,61,46,0.15)]">
            <Image
              src={assets.vission_mission_pic}
              alt="Cardinal Torch agricultural operations"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/55 to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mt-6 rounded-2xl border border-[#0f3d2e]/10 bg-white px-6 py-5 shadow-[0_8px_24px_rgba(15,61,46,0.06)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Established
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0f3d2e]">2020</p>
            <p className="mt-1 text-sm text-slate-600">Nigeria</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StoryIntro;
