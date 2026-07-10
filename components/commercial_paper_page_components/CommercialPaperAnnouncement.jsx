"use client";

import { motion } from "framer-motion";
import { cardReveal, revealUp, staggerContainer, viewportOnce } from "@utils/homeAnimations";
import { commercialPaperAnnouncement } from "./commercialPaperData";

const CommercialPaperAnnouncement = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid grid-cols-3 gap-4 tab-s:grid-cols-1"
    >
      {commercialPaperAnnouncement.dates.map((item, index) => (
        <motion.div
          key={item.label}
          variants={cardReveal(index * 0.06)}
          className="rounded-2xl border border-[#0f3d2e]/10 bg-white px-6 py-5 shadow-[0_8px_24px_rgba(15,61,46,0.06)]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {item.label}
          </p>
          <p className="mt-2 text-sm font-semibold leading-6 text-[#0f3d2e] phone:text-sm">
            {item.value}
          </p>
        </motion.div>
      ))}
    </motion.section>
  );
};

export default CommercialPaperAnnouncement;
