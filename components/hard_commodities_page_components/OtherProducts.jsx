"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "@assets/assets";
import {
  cardReveal,
  revealUp,
  staggerContainer,
  viewportOnce,
} from "@utils/homeAnimations";

const otherProducts = [
  {
    img: assets.cashews_img,
    name: "Cashews",
    desc: "Our current capacity is 200 MT of Raw Cashew Nuts and 50 MT of semi-processed cashews per month.",
  },
  {
    img: assets.cocoa_img,
    name: "Cocoa",
    desc: "Cardinal Torch is a strong player in global cocoa trade, shipping up to 200MT monthly.",
  },
  {
    img: assets.coffee_img,
    name: "Coffee",
    desc: "Coffee is vital to the global economy, with roasters, packers, growers, and marketers depending on it.",
  },
  {
    img: assets.soya_img,
    name: "Soya",
    desc: "Soybeans are a significant protein source, cultivated worldwide as a food and industrial commodity.",
  },
  {
    img: assets.sesame_img,
    name: "Sesame Seed",
    desc: "Nutritionally rich in healthy fats, protein, fiber, and minerals like calcium, magnesium, and iron.",
  },
];

const OtherProducts = () => {
  return (
    <section className="bg-white px-[5vw] py-20 phone:py-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-7xl"
      >
        <motion.p
          variants={revealUp(0)}
          className="text-xs font-bold uppercase tracking-[0.2em] text-primary"
        >
          Other Products
        </motion.p>

        <div className="mt-8 grid grid-cols-5 gap-4 tab:grid-cols-3 phone:grid-cols-1 phone:gap-6">
          {otherProducts.map((product) => (
            <motion.article
              key={product.name}
              variants={cardReveal(0)}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-[#fafafa]"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 20vw"
                />
              </div>
              <div className="flex flex-col gap-2 p-4">
                <h3 className="text-sm font-bold text-[#0f3d2e]">
                  {product.name}
                </h3>
                <p className="text-xs leading-5 text-slate-600">{product.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default OtherProducts;
