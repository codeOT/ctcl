"use client";
import { assets } from "@assets/assets";
import HeroCommodityPrices from "@components/home_page_components/HeroCommodityPrices";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  revealUp,
  springSoft,
  staggerContainer,
} from "@utils/homeAnimations";

const READY_TO_EAT_URL =
  process.env.NEXT_PUBLIC_READY_TO_EAT_URL ??
  "https://www.cardinaltreats.org/";

const SLIDE_DURATION = 100000;

const slides = [
  {
    id: "commodity",
    image: assets.hero_img_1,
    kicker: "Redefining Africa's Commodity Supply Chain",
    title: (
      <>
        Building a{" "}
        <span className="font-semibold">
          Sustainable 
        </span>{" "}
        commodity ecosystem.
      </>
    ),
  },
  {
    id: "sourcing",
    image: assets.hero_img_2,
    kicker: "From Farm to Market",
    title: (
      <>
        Locally sourced,{" "}
        <span className="font-semibold">
        Globally 
        </span>{" "}
       connected
      </>
    ),
    subtitle:
      "Delivering quality soft commodities from West Africa to global partners.",
  },
  {
    id: "global",
    image: assets.hero_img_3,
    kicker: "Global Reach",
    title: (
      <>
        Connecting{" "}
        <span className="font-semibold underline underline-offset-4">
          Africa
        </span>{" "}
        to the World.
      </>
    ),
    subtitle:
      "Import, export, and trade solutions built on trust and reliability.",
  },
  {
    id: "commercial-paper",
    image: assets.cpHero,
    kicker: "Now Open · Commercial Paper",
    title: (
      <>
        Cardinal Torch Launches Series 1 of{" "}
        <span className="font-semibold text-secondary">₦30 Billion</span>{" "}
         Commercial Paper
      </>
    ),
    subtitle:
      "",
    cta: {
      label: "View Commercial Paper",
      href: "/commercial-paper",
      internal: true,
    },
    noOverlay: true,
    imageClassName: "object-cover object-center",
  },
  {
    id: "rte",
    image: assets.herocash,
    kicker: "FMCG · Cardinal Treats",
    title: (
      <>
        Cardinal Treats{" "}
        <span className="font-semibold underline underline-offset-4 text-secondary">
          Ready to Eat
        </span>
      </>
    ),
    subtitle:
      "Premium ready-to-eat cashew snacks — crafted for quality and global taste.",
    cta: {
      label: "Explore Cardinal Treats",
      href: READY_TO_EAT_URL,
    },
    noOverlay: true,
  },
];

const HeroSlideContent = ({ slide, isActive }) => {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={slide.id}
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={staggerContainer}
          className="z-[1] flex w-full max-w-4xl flex-col items-center gap-4 px-4 phone:gap-3 tab-s:px-5"
        >
          <motion.p
            variants={revealUp(0)}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90 phone:text-xs"
          >
            {slide.kicker}
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 56, scale: 0.9, filter: "blur(12px)" },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: { ...springSoft, delay: 0.12 },
              },
            }}
            className="page-header-title px-2 font-light leading-tight text-white phone:text-[1.65rem] phone:leading-[1.2]"
          >
            {slide.title}
          </motion.h1>

          {slide.subtitle && (
            <motion.p
              variants={revealUp(0.2)}
              className="mb-8 max-w-2xl px-2 text-lg font-medium text-white/90 phone:mb-2 phone:text-sm tab-s:mb-4"
            >
              {slide.subtitle}
            </motion.p>
          )}

          {slide.cta &&
            (slide.cta.internal ? (
              <motion.div variants={revealUp(0.32)}>
                <Link
                  href={slide.cta.href}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] shadow-lg transition hover:scale-[1.04] active:scale-[0.97]"
                >
                  {slide.cta.label}
                  <i className="fi fi-rr-arrow-small-right text-sm" />
                </Link>
              </motion.div>
            ) : (
              <motion.a
                variants={revealUp(0.32)}
                href={slide.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e] shadow-lg"
              >
                {slide.cta.label}
                <i className="fi fi-rr-arrow-up-right text-sm" />
              </motion.a>
            ))}

          {slide.productImage && (
            <motion.div
              variants={revealUp(0.4)}
              className="mt-2 hidden tab-m:block"
            >
              <Image
                src={slide.productImage}
                alt="Cardinal Treats product"
                className="h-48 w-48 object-contain drop-shadow-2xl"
              />
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToSlide = useCallback((index) => {
    setActiveIndex((index + slides.length) % slides.length);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85dvh] min-h-[85dvh] w-full overflow-hidden text-center text-white">
      <motion.div
        className="flex h-full"
        animate={{ x: `-${activeIndex * 100}%` }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="relative flex min-w-full flex-col items-center justify-center px-4 pt-20 phone:pt-16 pb-28 phone:pb-32"
          >
            <Image
              src={slide.image}
              alt={
                slide.id === "commercial-paper"
                  ? "Cardinal Torch Commercial Paper issuance"
                  : ""
              }
              priority={index < 2}
              fill
              className={`select-none ${slide.imageClassName || "object-cover object-center"}`}
            />
            {!slide.noOverlay && (
              <>
                <div className="absolute inset-0 bg-[#00000045]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00000066] via-transparent to-[#00000022]" />
              </>
            )}

            {slide.productImage && (
              <motion.div
                initial={{ opacity: 0, x: 80, rotate: 8 }}
                animate={
                  activeIndex === index
                    ? { opacity: 1, x: 0, rotate: 0 }
                    : { opacity: 0, x: 80 }
                }
                transition={{ ...springSoft, delay: 0.35 }}
                className="pointer-events-none absolute right-[10vw] top-1/2 z-[1] hidden -translate-y-1/2 tab-m:block"
              >
                <Image
                  src={slide.productImage}
                  alt="Cardinal Treats product"
                  className="h-72 w-72 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                />
              </motion.div>
            )}

            <HeroSlideContent slide={slide} isActive={activeIndex === index} />
          </div>
        ))}
      </motion.div>

      <HeroCommodityPrices />

      <div className="absolute bottom-[5.5rem] left-1/2 z-[3] flex -translate-x-1/2 items-center gap-2 phone:bottom-[6.75rem] phone:gap-1.5">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={prevSlide}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          <i className="fi fi-rr-angle-small-left" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-secondary"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={nextSlide}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          <i className="fi fi-rr-angle-small-right" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
