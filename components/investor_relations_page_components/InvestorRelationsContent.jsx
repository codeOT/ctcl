"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";
import {
  irContact,
  irMaterials,
  irOpportunity,
  irOverview,
} from "./investorRelationsData";

const InvestorRelationsContent = () => {
  return (
    <>
      <section className="bg-white px-[5vw] py-16 phone:py-12">
        <div className="mx-auto max-w-4xl">
          <motion.div
            variants={revealUp(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h2 className="section-header text-[#0f3d2e]">{irOverview.title}</h2>
            <motion.div
              variants={lineGrow(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-4 h-1 w-16 origin-left bg-secondary"
            />
          </motion.div>

          {irOverview.paragraphs.map((paragraph) => (
            <motion.p
              key={paragraph.slice(0, 40)}
              variants={revealUp(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 text-base leading-relaxed text-slate-700"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

      <section className="bg-[#faf6ee] px-[5vw] py-16 phone:py-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={revealUp(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="overflow-hidden rounded-[2rem] bg-[#0f3d2e] px-8 py-10 phone:px-5 phone:py-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
              {irOpportunity.eyebrow}
            </p>
            <h2 className="mt-3 max-w-3xl font-sans text-3xl font-bold leading-tight text-white phone:text-2xl">
              {irOpportunity.heading}
            </h2>
            <motion.div
              variants={lineGrow(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-5 h-1 w-16 origin-left bg-secondary"
            />

            {irOpportunity.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-5 max-w-3xl text-base leading-relaxed text-white/85"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={irOpportunity.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:bg-white"
              >
                {irOpportunity.primaryCta.label}
                <i className="fi fi-rr-arrow-small-right" />
              </Link>
              <Link
                href={irOpportunity.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                {irOpportunity.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-[5vw] py-16 phone:py-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={revealUp(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="max-w-3xl"
          >
            <h2 className="section-header text-[#0f3d2e]">
              {irMaterials.title}
            </h2>
            <motion.div
              variants={lineGrow(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-4 h-1 w-16 origin-left bg-secondary"
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              {irMaterials.description}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid grid-cols-2 gap-6 phone:grid-cols-1"
          >
            {irMaterials.items.map((item, index) => (
              <motion.article
                key={item.title}
                variants={cardReveal(index * 0.06)}
                className="flex flex-col rounded-2xl border border-[#0f3d2e]/10 bg-[#f4f7f4] p-7 phone:p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0f3d2e] text-secondary">
                  <i className="fi fi-rr-document text-xl" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#0f3d2e]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <a
                  href={item.downloadUrl}
                  download={item.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#0f3d2e] px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-primary"
                >
                  {item.downloadLabel}
                  <i className="fi fi-rr-download" aria-hidden />
                </a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0f3d2e] px-[5vw] py-16 phone:py-12">
        <motion.div
          variants={revealUp(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="section-header text-white">{irContact.title}</h2>
          <p className="mt-5 text-left text-base leading-relaxed text-white/85">
            {irContact.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={irContact.href}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:bg-white"
            >
              {irContact.buttonLabel}
              <i className="fi fi-rr-arrow-small-right" />
            </Link>
            <a
              href={`mailto:${irContact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              {irContact.email}
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default InvestorRelationsContent;
