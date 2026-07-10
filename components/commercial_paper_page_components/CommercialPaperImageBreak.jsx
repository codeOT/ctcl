"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { revealUp, viewportOnce } from "@utils/homeAnimations";

const CommercialPaperImageBreak = ({
  src,
  alt,
  caption,
  aspect = "wide",
  fit = "cover",
  className = "",
}) => {
  const aspectClass =
    aspect === "banner"
      ? "aspect-[21/9] phone:aspect-[16/11]"
      : aspect === "square"
        ? "aspect-square max-w-2xl mx-auto"
        : "aspect-[16/9] phone:aspect-[4/3]";

  return (
    <motion.figure
      variants={revealUp(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`overflow-hidden rounded-3xl shadow-[0_16px_40px_rgba(15,61,46,0.12)] ${className}`}
    >
      <div
        className={`relative w-full ${aspectClass} ${
          fit === "contain" ? "bg-white" : ""
        }`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className={fit === "contain" ? "object-contain p-4 phone:p-3" : "object-cover"}
          sizes="(max-width: 768px) 100vw, 1280px"
        />
        {fit === "cover" && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f3d2e]/30 to-transparent" />
        )}
      </div>
      {caption && (
        <figcaption className="bg-white px-6 py-4 text-center text-sm text-slate-600 phone:px-4">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
};

export default CommercialPaperImageBreak;
