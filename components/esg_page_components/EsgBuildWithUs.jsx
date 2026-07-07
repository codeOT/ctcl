"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealUp, viewportOnce } from "@utils/homeAnimations";
import { esgBuildWithUs } from "./esgData";

const EsgBuildWithUs = () => {
  return (
    <section className="rounded-3xl border border-secondary/30 bg-secondary/10 px-8 py-12 phone:px-5 phone:py-8">
      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-3xl text-justify"
      >
        <h2 className="text-3xl font-bold text-[#0f3d2e] phone:text-2xl">
          {esgBuildWithUs.title}
        </h2>

        <ReadMoreContent
          paragraphs={esgBuildWithUs.paragraphs}
          previewCount={1}
          className="mt-6"
          paragraphClassName="text-sm leading-7 text-slate-700 phone:leading-6"
        />

        <Link
          href="/contact-us"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
        >
          Get in Touch
          <i className="fi fi-rr-arrow-small-right" aria-hidden />
        </Link>
      </motion.div>
    </section>
  );
};

export default EsgBuildWithUs;
