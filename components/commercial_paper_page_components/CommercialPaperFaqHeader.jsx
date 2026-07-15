"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { revealUp } from "@utils/homeAnimations";

const CommercialPaperFaqHeader = () => {
  return (
    <section className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden phone:min-h-[300px]">
      <Image
        src={assets.cpHero}
        alt=""
        fill
        priority
        className="object-cover object-center scale-105 blur-[2px]"
      />

      <div className="absolute inset-0 bg-white/75" />

      <div className="relative z-[1] mx-auto max-w-4xl px-6 py-20 text-center phone:px-4 phone:py-16">
        <motion.h1
          variants={revealUp(0)}
          initial="hidden"
          animate="visible"
          className="text-3xl font-bold leading-tight text-[#1a1a1a] phone:text-2xl"
        >
          Cardinal Torch ₦30 Billion Commercial Paper Programme:
          <br />
           Frequently Asked Questions (FAQs)
        </motion.h1>

        <motion.div
          variants={revealUp(0.12)}
          initial="hidden"
          animate="visible"
          className="mt-6 inline-flex"
        >
          <span className="rounded-full bg-secondary px-8 py-3 text-base font-bold text-white phone:px-6 phone:text-sm">
            Frequently Asked Questions (FAQs)
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default CommercialPaperFaqHeader;
