"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  lineGrow,
  revealLeft,
  revealRight,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const whyUsItems = [
  {
    title: "Maintaining high quality standards",
    desc: "At Cardinal Torch, we uphold high standards to meet domestic and international quality requirements.",
  },
  {
    title: "Environmental & Creative Methods",
    desc: "Agricultural productivity is increased and environmental stewardship is promoted through the use of creative techniques.",
  },
  {
    title: "Service You Can Trust",
    desc: "We are regarded highly in the agro-commodity sector because of our track record of providing dependable services to client.",
  },
];

const AboutUs = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#f5f5f1] px-[10vw] py-10 phone:px-[5vw] pb-48 phone:pb-16 phone:py-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-5 items-stretch gap-8 tab-m:grid-cols-1 tab-m:gap-6">
        <motion.div
          variants={revealLeft(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="col-span-3 flex flex-col tab-m:col-span-1"
        >
          <h2 className="text-4xl font-bold uppercase tracking-wide text-[#0f3d2e] phone:text-lg">
            About Us
          </h2>
          <motion.div
            variants={lineGrow(0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mb-6 mt-3 h-1 w-14 origin-left bg-secondary"
          />

          <p className="mb-5 text-[20px] leading-7 text-slate-800 phone:text-sm phone:leading-6">
            We leverage ethical local collaborations to meet the increasing demand
            for Africa-sourced agricultural commodities in the global market.
          </p>
          <p className="mb-8 text-[15px] leading-7 text-slate-800 phone:text-sm phone:leading-6">
            Our company was established with the objective of transforming the
            commodity and agricultural trading sector in Nigeria and Africa by
            engaging in large-scale commodity trading and processing into semi and
            finished agricultural commodities with a particular emphasis on
            enhancing efficiency, productivity, and sustainability.
          </p>

          <motion.div
            whileHover={{ scale: 1.04, x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <Link
              href="/about-us/our-story"
              className="inline-flex w-fit rounded-full border-2 border-slate-900 bg-white px-8 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            >
              Read More
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          variants={revealRight(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="col-span-2 tab-m:col-span-1"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex h-full flex-col bg-[#0f3d2e] px-8 py-8 phone:px-6 phone:py-6"
          >
            <motion.p
              variants={revealUp(0)}
              className="text-xs font-medium uppercase tracking-widest text-white/90"
            >
              Why Us
            </motion.p>
            <motion.h3
              variants={revealUp(0.08)}
              className="mt-3 text-3xl font-bold leading-tight text-[#d4e157] tab-s:text-2xl"
            >
              We are accredited!
            </motion.h3>
            <motion.p
              variants={revealUp(0.14)}
              className="mt-4 text-sm leading-6 text-white/95"
            >
              Committed to excellence in agribusiness through adherence to
              industry standards for sustainable operations and innovative
              solutions.
            </motion.p>

            <ul className="mt-6 flex flex-col gap-5">
              {whyUsItems.map((item) => (
                <motion.li
                  key={item.title}
                  variants={revealUp(0.2)}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="flex gap-3"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d4e157]"
                    aria-hidden
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#d4e157]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-white/90">
                      {item.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
