"use client";
import Link from "next/link";

const Header = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#fde9a3] px-[5vw] py-12 phone:py-10">
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full border-[36px] border-[#0f3d2e] phone:-right-24 phone:h-[220px] phone:hidden phone:w-[220px] phone:border-[24px]" />
      <div className="pointer-events-none absolute right-[18%] top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-[#0f3d2e]/5 phone:hidden" />

      <div className="relative z-[1] mx-auto max-w-7xl">
        <p className="text-xs font-medium text-[#0f3d2e]/70">
          <Link href="/about-us" className="hover:text-primary">
            About
          </Link>{" "}
          / Our Team
        </p>

        <h1 className="page-header-title mt-2 text-[#0f3d2e]">
          Meet Our Team
        </h1>

        <div className="mt-3 h-[3px] w-16 bg-[#0f3d2e]" />

        <p className="mt-5 max-w-md text-sm leading-7 text-[#0f3d2e] phone:max-w-full phone:text-sm phone:leading-6">
          Meet our exceptional team at Cardinal Torch! Comprising of diverse
          talents and expertise, we are a dedicated group committed to
          excellence.
        </p>
      </div>
    </section>
  );
};

export default Header;
