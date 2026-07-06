"use client";
import { assets } from "@assets/assets";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  cardReveal,
  lineGrow,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const services = [
  {
    title: "Plantation",
    desc: "We support plantation development with field partnerships focused on traceability, productivity, and sustainable farming practices.",
    image: assets.plantation,
  },
  {
    title: "Storage",
    desc: "Secure storage and handling systems preserve quality and minimize post-harvest loss before local distribution or international shipment.",
    image: assets.jutebags,
  },
  {
    title: "Processing",
    desc: "We process commodities to market-ready standards using quality controls aligned with domestic and export requirements.",
    image: assets.cp,
  },
  {
    title: "Supply",
    desc: "Our supply network connects producers and buyers with reliable fulfillment, transparent coordination, and consistent lead times.",
    image: assets.hero_img_2,
  },
  {
    title: "Import and Export",
    desc: "End-to-end trade support including documentation, logistics planning, and cross-border execution for smooth commodity movement.",
    image: assets.ie,
  },
];

const Operations = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full overflow-visible bg-[#d9e5d1] px-[10vw] py-10 phone:px-[5vw] phone:py-8">
      <Image
        src={assets.maize_bg_illustration}
        alt=""
        aria-hidden
        priority
        className="pointer-events-none absolute bottom-4 -left-16 z-20 h-44 w-64 select-none opacity-50 phone:bottom-2 phone:left-2 phone:h-28 phone:w-36"
      />

      <motion.div
        variants={revealUp(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-8 max-w-3xl"
      >
        <h2 className="mb-5 text-6xl font-bold text-[#0f3d2e] phone:text-xl">
          Services
        </h2>
        <h2 className="text-4xl text-[#0f3d2e] phone:text-xl">
          Commodity Sourcing & Supply:
        </h2>
        <motion.div
          variants={lineGrow(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-3 h-1 w-20 origin-left bg-secondary"
        />
        <p className="mt-4 text-[20px] leading-7 text-slate-600 phone:text-sm phone:leading-6">
          We source and supply high-quality agricultural and mineral commodities
          across Nigeria and international markets. Our network of trusted
          producers and suppliers ensures consistent quality and timely delivery.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-3 gap-9 tab-m:grid-cols-2 phone:grid-cols-1"
      >
        {services.map((service, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={service.title}
              variants={cardReveal(index * 0.06)}
              onMouseEnter={() => setActiveIndex(index)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className={`flex min-h-[280px] flex-col overflow-hidden rounded-2xl border phone:min-h-0 ${
                isActive
                  ? "border-slate-400/40 bg-[#0f3d2e] text-white shadow-xl"
                  : "border-transparent bg-[#f4f6f2] text-[#0f3d2e]"
              }`}
            >
              <div className="relative h-40 w-full shrink-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 transition ${
                    isActive ? "bg-black/15" : "bg-white/10"
                  }`}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3
                  className={`text-2xl font-bold leading-tight ${
                    isActive ? "text-white" : "text-[#0f3d2e]"
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`mt-3 flex-1 text-sm leading-6 ${
                    isActive ? "text-white/90" : "text-slate-600"
                  }`}
                >
                  {service.desc}
                </p>

                <Link
                  href="/services"
                  className={`mt-5 inline-flex items-center gap-1 text-sm font-bold transition hover:opacity-80 ${
                    isActive ? "text-white" : "text-[#0f3d2e]"
                  }`}
                >
                  Read More
                  <motion.span
                    animate={isActive ? { x: [0, 4, 0] } : { x: 0 }}
                    transition={{
                      repeat: isActive ? Infinity : 0,
                      duration: 1.2,
                    }}
                    aria-hidden
                  >
                    &gt;
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Operations;
