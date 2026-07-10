"use client";

import { motion } from "framer-motion";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import { issuanceOverview } from "./commercialPaperData";

const CommercialPaperOfferTable = () => {
  return (
    <section>
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-8 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Offer Details
        </p>
        <h2 className="section-header mt-3 text-[#0f3d2e]">
          Commercial Paper Issuance Overview
        </h2>
      </motion.div>

      <motion.div
        variants={revealUp(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="overflow-hidden rounded-2xl border border-[#0f3d2e]/10 bg-white shadow-[0_8px_24px_rgba(15,61,46,0.06)]"
      >
        <ul className="divide-y divide-[#0f3d2e]/10">
          {issuanceOverview.map((row, index) => (
            <li
              key={row.item}
              className={`grid grid-cols-[minmax(140px,34%)_1fr] gap-4 px-6 py-5 phone:grid-cols-1 phone:gap-2 phone:px-4 phone:py-4 ${
                index % 2 === 0 ? "bg-white" : "bg-[#fafafa]"
              }`}
            >
              <p className="text-sm font-semibold text-[#0f3d2e]">{row.item}</p>
              <p className="text-sm leading-6 text-slate-700">{row.details}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};

export default CommercialPaperOfferTable;
