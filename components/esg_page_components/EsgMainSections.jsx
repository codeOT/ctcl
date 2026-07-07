"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ReadMoreContent from "@components/ReadMoreContent";
import { revealLeft, revealRight, viewportOnce } from "@utils/homeAnimations";
import { esgMainSections } from "./esgData";

const EsgMainSections = () => {
  return (
    <section className="flex flex-col gap-12 phone:gap-10">
      {esgMainSections.map((section, index) => {
        const imageLeft = index % 2 === 0;

        return (
          <motion.article
            key={section.id}
            id={section.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`scroll-mt-28 rounded-3xl p-8 phone:p-5 ${
              index % 2 === 1 ? "bg-[#faf6ee]" : "bg-white"
            } shadow-[0_8px_24px_rgba(15,61,46,0.06)]`}
          >
            <div className="grid grid-cols-2 items-start gap-10 tab-m:grid-cols-1 tab-m:gap-8">
              {imageLeft ? (
                <>
                  <SectionImage section={section} />
                  <SectionText section={section} />
                </>
              ) : (
                <>
                  <SectionText section={section} className="tab-m:order-2" />
                  <SectionImage section={section} className="tab-m:order-1" />
                </>
              )}
            </div>
          </motion.article>
        );
      })}
    </section>
  );
};

const SectionImage = ({ section, className = "" }) => (
  <motion.div
    variants={revealLeft(0.05)}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    className={className}
  >
    <div className="relative h-72 overflow-hidden rounded-2xl tab-m:h-56">
      <Image
        src={section.image}
        alt={section.alt}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/40 to-transparent" />
    </div>
  </motion.div>
);

const SectionText = ({ section, className = "" }) => (
  <motion.div
    variants={revealRight(0.08)}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    className={className}
  >
    <h3 className="text-2xl font-bold text-[#0f3d2e] phone:text-xl">
      {section.title}
    </h3>
    <ReadMoreContent
      paragraphs={section.paragraphs}
      previewCount={1}
      className="mt-5 text-justify"
    />
  </motion.div>
);

export default EsgMainSections;
