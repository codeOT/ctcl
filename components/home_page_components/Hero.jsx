"use client";
import { motion } from "framer-motion";

// const READY_TO_EAT_URL =
//   process.env.NEXT_PUBLIC_READY_TO_EAT_URL ??
//   "https://readytoeat.cardinaltorch.com";

const Hero = () => {
  const container = (delay) => ({
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.5, delay: delay } },
  });
  return (
    <motion.div className="flex items-center justify-center relative w-full h-screen text-white text-center">
      <div className="flex flex-col items-center gap-10 px-[3vw] w-[75%] tab-s:w-full z-[1]">
        <div>
          <motion.p
            variants={container(0)}
            initial="hidden"
            animate="visible"
            className="font-light text-lg phone:text-sm"
          >
            Redefining Africa's Commodity Supply Chain
          </motion.p>
          <motion.h1
            variants={container(0.5)}
            initial="hidden"
            animate="visible"
            className="text-5xl tab-s:text-4xl leading-tight mt-5 font-light"
          >
            Your Trusted Partner in Seamless{" "}
            <span className="font-semibold underline underline-offset-4">
              Commodity Trade
            </span>{" "}
            and Market Solutions.
          </motion.h1>
        </div>

        {/* <motion.div
          variants={container(1)}
          initial="hidden"
          animate="visible"
          className="w-full max-w-xl"
        >
          <a
            href={READY_TO_EAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center gap-0 overflow-hidden rounded-full bg-white py-1.5 pl-4 pr-1.5 text-left shadow-[0_8px_30px_rgb(0,0,0,0.12)] ring-1 ring-black/5 transition hover:shadow-[0_12px_40px_rgb(0,0,0,0.16)]"
          >
            <span className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                <i className="fi fi-rr-shop text-base" aria-hidden />
              </span>
              <span className="text-sm font-semibold text-slate-800 tab-s:text-xs">
                Ready to Eat
              </span>
            </span>
            <span className="mx-3 h-8 w-px shrink-0 bg-slate-200" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-sm text-slate-400 tab-s:text-xs">
              Visit our Ready to Eat snack range
            </span>
            <span
              className="ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white transition group-hover:bg-rose-600"
              aria-hidden
            >
              <i className="fi fi-rr-arrow-small-right text-lg leading-none" />
            </span>
          </a>
        </motion.div> */}
      </div>
      <div className="absolute bottom-0 left-0 bg-gradient-to-t from-[#00000050] to-transparent w-full h-[50%] z-0"></div>
    </motion.div>
  );
};
export default Hero;
