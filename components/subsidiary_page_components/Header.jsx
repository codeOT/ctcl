"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealUp } from "@utils/homeAnimations";

const Header = () => {
  return (
    <section className="relative flex min-h-[42vh] w-full items-end overflow-hidden phone:min-h-[36vh]">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={assets.login_banner}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-[#0f3d2e]/70"
      />

      <div className="relative z-[1] w-full px-[5vw] pb-12 pt-28 phone:pb-8 phone:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.p
            variants={revealUp(0)}
            initial="hidden"
            animate="visible"
            className="text-xs font-medium text-white/70"
          >
            <Link href="/about-us" className="hover:text-white">
              About
            </Link>{" "}
            / Subsidiaries
          </motion.p>

          <motion.h1
            variants={revealUp(0.12)}
            initial="hidden"
            animate="visible"
            className="page-header-title mt-3 text-white"
          >
            Subsidiaries
          </motion.h1>

          <motion.div
            variants={lineGrow(0.28)}
            initial="hidden"
            animate="visible"
            className="mt-4 h-[3px] w-20 origin-left bg-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Header;
