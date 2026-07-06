"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import { lineGrow, revealLeft, revealRight, viewportOnce } from "@utils/homeAnimations";

const Cooperative = () => {
  return (
    <section className="bg-[#0f3d2e] px-[5vw] py-16 phone:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-12 tab-m:grid-cols-1 tab-m:gap-8">
        <motion.div
          variants={revealLeft(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="tab-m:order-2"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary/90">
            Cooperative
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white phone:text-2xl">
            Join Our Cooperative
          </h2>
          <motion.div
            variants={lineGrow(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-4 h-1 w-14 origin-left bg-secondary"
          />
          <p className="mt-5 text-sm leading-7 text-white/80">
            Cardinal Torch Cooperative provides a platform for individual and
            corporate members to collaborate on commodity processing and export
            contracts and benefit from the proceeds of trade.
          </p>
          <Link
            href="/contact-us"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] transition hover:brightness-95"
          >
            Find Out More
            <i className="fi fi-rr-arrow-small-right" aria-hidden />
          </Link>
        </motion.div>

        <motion.div
          variants={revealRight(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="tab-m:order-1"
        >
          <div className="overflow-hidden rounded-3xl bg-white/5 p-4">
            <Image
              src={assets.cooperative_img}
              alt="Cardinal Torch Cooperative"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Cooperative;
