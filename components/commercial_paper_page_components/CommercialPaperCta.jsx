"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import { informationMemorandum } from "./commercialPaperData";

const CommercialPaperCta = () => {
  return (
    <section className="rounded-3xl border border-secondary/30 bg-secondary/10 px-8 py-12 phone:px-5 phone:py-8">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-3xl"
      >
        <h2 className="text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
          {informationMemorandum.title}
        </h2>

        <ReadMoreContent
          paragraphs={informationMemorandum.paragraphs}
          previewCount={1}
          className="mt-6"
          paragraphClassName="text-sm leading-7 text-slate-700 phone:leading-6"
        />

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={informationMemorandum.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
          >
            {informationMemorandum.downloadLabel}
            <i className="fi fi-rr-download" aria-hidden />
          </a>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full border border-[#0f3d2e] bg-white px-6 py-3 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
          >
            Contact Our Team
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CommercialPaperCta;
