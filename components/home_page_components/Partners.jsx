"use client";
import { assets } from "@assets/assets";
import { motion } from "framer-motion";
import Image from "next/image";
import { revealScale, viewportOnce } from "@utils/homeAnimations";

const partners = [
  {
    name: "Agroforce",
    icon: assets.agroforce_icon,
    widthClass: "w-[360px] min-w-[360px]",
  },
  {
    name: "ETG",
    icon: assets.ETG_icon,
    widthClass: "w-[120px] min-w-[120px]",
  },
  {
    name: "Olam Agri",
    icon: assets.olam_agri_icon,
    widthClass: "w-[240px] min-w-[240px]",
  },
  {
    name: "Sucden",
    icon: assets.sucden_icon,
    widthClass: "w-[200px] min-w-[200px]",
  },
];

const Partners = () => {
  const marqueeItems = [...partners, ...partners];

  return (
    <motion.section
      variants={revealScale(0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="partners relative w-full overflow-hidden bg-[#d9e5d1]/30 py-10 phone:py-6"
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5 }}
        className="mb-6 px-[10vw] text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0f3d2e]/70 phone:px-[5vw]"
      >
        Our Partners
      </motion.p>

      <ul className="partners-carousel flex w-max items-center gap-20 whitespace-nowrap">
        {marqueeItems.map((partner, index) => (
          <motion.li
            key={`${partner.name}-${index}`}
            aria-hidden={index >= partners.length}
            whileHover={{ scale: 1.08, y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className={`flex h-20 items-center phone:h-16 ${partner.widthClass}`}
          >
            <Image
              src={partner.icon}
              alt={index >= partners.length ? "" : partner.name}
              title={partner.name}
              className="h-full w-full object-contain object-center opacity-80 transition-opacity hover:opacity-100"
            />
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};

export default Partners;
