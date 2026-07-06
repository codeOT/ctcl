"use client";

import { assets } from "@assets/assets";
import { animate, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { staggerContainer, viewportOnce } from "@utils/homeAnimations";

const milestonesData = [
  {
    id: "export",
    countTo: 3000,
    suffix: "+",
    label: "Metric tonnes exported across the globe",
    image: assets.coffee_img,
    alt: "Coffee beans prepared for export",
  },
  {
    id: "partners",
    countTo: 20,
    suffix: "+",
    label: "Partners spread across the world",
    image: assets.shake,
    alt: "Business partners handshake",
  },
  {
    id: "farmers",
    countTo: 3,
    suffix: "k",
    label: "Farmers across West Africa",
    image: assets.farmer,
    alt: "Farmers harvesting produce",
  },
  {
    id: "employees",
    countTo: 70,
    suffix: "+",
    label: "Employees across Nigeria and the UK",
    image: assets.hero_img_2,
    alt: "Cardinal Torch team",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function AnimatedCounter({ to, suffix, className, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let controls;
    const timeout = setTimeout(() => {
      controls = animate(0, to, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => setDisplay(Math.round(value)),
      });
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      controls?.stop();
    };
  }, [isInView, to, delay]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

const MilestoneCard = ({ item, index }) => {
  return (
    <motion.article
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={cardVariants}
      className="relative h-[168px] min-w-0 overflow-hidden bg-white phone:h-[156px]"
    >
      <div className="absolute inset-0">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, 25vw"
        />
      </div>

      <div
        className="relative z-10 flex h-full w-[64%] flex-col justify-center bg-white pl-5 pr-6 py-4 phone:w-[68%] phone:pl-4 phone:pr-5"
        style={{
          clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute bottom-0 right-[18%] top-0 z-20 w-[5px]  phone:right-[16%] phone:w-1"
          style={{ transform: "skewX(-19deg)" }}
          aria-hidden
        />

        <AnimatedCounter
          to={item.countTo}
          suffix={item.suffix}
          delay={index * 0.1 + 0.1}
          className="text-[2.5rem] font-bold leading-none tracking-tight text-[#0f3d2e] phone:text-[1.65rem]"
        />

        <p className="mt-2 max-w-[150px] text-[17px] font-medium leading-4 text-[#0f3d2e]/90 phone:mt-1.5 phone:text-[10px] phone:leading-[1.35]">
          {item.label}
        </p>
      </div>
    </motion.article>
  );
};

const Milestones = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative z-[1] w-full bg-[#d9e5d1] px-[5vw] py-14 phone:px-4 phone:py-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-3 tab:grid-cols-2 phone:grid-cols-1 phone:gap-4">
        {milestonesData.map((item, index) => (
          <MilestoneCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </motion.section>
  );
};

export default Milestones;
