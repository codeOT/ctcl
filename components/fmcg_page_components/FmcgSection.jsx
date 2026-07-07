"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  revealLeft,
  revealRight,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const FmcgSection = ({ id, product, imageLeft, creamBg, cta }) => {
  const imageVariants = imageLeft ? revealLeft(0) : revealRight(0);
  const textSlideVariants = imageLeft ? revealRight(0.05) : revealLeft(0.05);

  const CtaLink = cta?.external ? "a" : Link;
  const ctaProps = cta?.external
    ? { href: cta.href, target: "_blank", rel: "noopener noreferrer" }
    : { href: cta?.href ?? "#" };

  const imageBlock = (
    <motion.div
      variants={imageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`relative h-80 w-full max-w-[600px] overflow-hidden rounded-2xl bg-slate-200 tab-s:mx-auto tab-s:h-64 tab-s:max-w-full ${
        imageLeft ? "ml-auto" : "mr-auto"
      }`}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 400px) 100vw, 400px"
        />
      </motion.div>
    </motion.div>
  );

  const textBlock = (
    <motion.div
      variants={textSlideVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col justify-center ${
        imageLeft ? "lg:pl-0" : "lg:pr-0"
      }`}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.h2
          variants={revealUp(0)}
          className="font-sans text-4xl font-semibold text-primary phone:text-xl"
        >
          {product.title}
        </motion.h2>
        <motion.p
          variants={revealUp(0)}
          className="mt-2 text-lg  leading-snug text-slate-900 phone:text-base"
        >
          {product.tagline}
        </motion.p>

        {Array.isArray(product.description) ? (
          product.description.map((paragraph) => (
            <motion.p
              key={paragraph.slice(0, 32)} 
              variants={revealUp(0)}
              className="mt-4 text-sm text-justify leading-7 text-slate-600 phone:text-sm phone:leading-6"
            >
              {paragraph}
            </motion.p>
          ))
        ) : (
          <motion.p
            variants={revealUp(0)}
            className="mt-4 text-sm leading-7 text-slate-600 phone:text-sm phone:leading-6"
          >
            {product.description}
          </motion.p>
        )}

        {cta && (
          <motion.div variants={revealUp(0)} className="mt-6">
            <CtaLink
              {...ctaProps}
              className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
            >
              {cta.label}
              <i className="fi fi-rr-arrow-small-right" aria-hidden />
            </CtaLink>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.45 }}
      className={`w-full scroll-mt-28 py-16 phone:py-12 ${
        creamBg ? "bg-[#faf6ee]" : "bg-white"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-x-4 gap-y-8 px-[5vw] lg:gap-x-6 tab-s:grid-cols-1">
        {imageLeft ? (
          <>
            {imageBlock}
            {textBlock}
          </>
        ) : (
          <>
            <div className="tab-s:order-2">{textBlock}</div>
            <div className="tab-s:order-1">{imageBlock}</div>
          </>
        )}
      </div>
    </motion.section>
  );
};

export default FmcgSection;
