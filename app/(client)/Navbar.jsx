"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { assets } from "@assets/assets";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "Home", path: "/" },
  {
    name: "About Us",
    path: "/about-us",
    dropdown: [
      { name: "Our Story", path: "/about-us/our-story" },
      { name: "Our Team", path: "/about-us/team" },
      { name: "ESG", path: "/about-us/esg" },
    ],
  },
  {
    name: "Products & Services",
    path: "/services",
    dropdown: [
      { name: "Service", path: "/services" },
      { name: "Soft Commodities", path: "/services/sesame-trade" },
      { name: "Hard Commodities", path: "/services/hard-commodities" },
      {
        name: "Commercial Paper",
        path: "/commercial-paper",
        children: [{ name: "FAQ", path: "/commercial-paper/faq" }],
      },
    ],
  },
  {
    name: "Media",
    path: "/blogs",
    dropdown: [
      { name: "Blogs", path: "/blogs" },
      { name: "Our Gallery", path: "/about-us/gallery" },
    ],
  },
  {
    name: "Subsidiaries",
    path: "/about-us/subsidiary",
  },
  { name: "Investor Relations", path: "/investor-relations" },
  { name: "FMCG", path: "/fmcg" },
];

const lightNavPaths = [
  "/services",
  "/about-us",
  "/blogs",
  "/fmcg",
  "/commercial-paper",
  "/investor-relations",
  "/contact-us",
  "/privacy-policy",
  "/cookie-policy",
];

const NavLink = ({ href, external, children, className, onClick }) => {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const [navIsOpen, setNavIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [mobileOpenMenus, setMobileOpenMenus] = useState({});
  const [scrolled, setScrolled] = useState(false);

  const isInnerPage = lightNavPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  const solidNav = scrolled || isInnerPage;

  const getActiveNavName = () => {
    if (pathname === "/") return "Home";
    if (pathname.startsWith("/about-us/subsidiary")) {
      return "Subsidiaries";
    }
    if (
      pathname === "/about-us" ||
      pathname.startsWith("/about-us/our-story") ||
      pathname.startsWith("/about-us/team") ||
      pathname.startsWith("/about-us/esg")
    ) {
      return "About Us";
    }
    if (
      pathname === "/services" ||
      pathname.startsWith("/services/sesame-trade") ||
      pathname.startsWith("/services/hard-commodities") ||
      pathname.startsWith("/commercial-paper")
    ) {
      return "Products & Services";
    }
    if (
      pathname === "/blogs" ||
      pathname.startsWith("/blogs/") ||
      pathname.startsWith("/about-us/gallery")
    ) {
      return "Media";
    }
    if (pathname.startsWith("/investor-relations")) return "Investor Relations";
    if (pathname.startsWith("/fmcg")) return "FMCG";
    return null;
  };

  const activeNavName = getActiveNavName();

  const isItemActive = (navItem) => activeNavName === navItem.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navIsOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navIsOpen]);

  const closeMenus = () => {
    setOpenMenu(null);
    setOpenSubMenu(null);
    setNavIsOpen(false);
    setMobileOpenMenus({});
  };

  const toggleMobileMenu = (name) => {
    setMobileOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const renderDropdownPanel = (navItem) => {
    const isMega = navItem.mega;

    if (isMega) {
      return (
        <div className="grid w-[520px] grid-cols-2 gap-0 p-2">
          {navItem.dropdown.map((group) => (
            <div
              key={group.name}
              className="rounded-xl bg-[#f5f5f1] p-4"
            >
              <NavLink
                href={group.path}
                onClick={closeMenus}
                className="mb-3 block text-xs font-bold uppercase tracking-widest text-[#0f3d2e]"
              >
                {group.name}
              </NavLink>
              <ul className="space-y-1">
                {group.children.map((child) => (
                  <li key={child.name}>
                    <NavLink
                      href={child.path}
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-sm capitalize text-slate-700 transition hover:bg-white hover:text-primary"
                    >
                      {child.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    }

    return (
      <ul className="relative min-w-[220px] py-2">
        {navItem.dropdown.map((entry) =>
          entry.children ? (
            <li
              key={entry.name}
              className="relative"
              onMouseEnter={() => setOpenSubMenu(entry.name)}
              onMouseLeave={() => setOpenSubMenu(null)}
            >
              <NavLink
                href={entry.path}
                onClick={closeMenus}
                className={`flex items-center justify-between gap-3 px-4 py-3 text-sm capitalize transition ${
                  openSubMenu === entry.name
                    ? "bg-[#f5f5f1] text-[#0f3d2e]"
                    : "text-slate-700 hover:bg-[#f5f5f1] hover:text-[#0f3d2e]"
                }`}
              >
                {entry.name}
                <i className="fi fi-rr-angle-small-right text-xs opacity-60" />
              </NavLink>

              <AnimatePresence>
                {openSubMenu === entry.name && (
                  <motion.div
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-full top-0 z-50 pl-1.5"
                  >
                    <ul className="min-w-[160px] overflow-hidden rounded-2xl border border-black/5 bg-white py-2 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                      {entry.children.map((child) => (
                        <li key={child.name}>
                          <NavLink
                            href={child.path}
                            onClick={closeMenus}
                            className="block px-4 py-3 text-sm capitalize text-slate-700 transition hover:bg-[#f5f5f1] hover:text-[#0f3d2e]"
                          >
                            {child.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ) : (
            <li key={entry.name}>
              <NavLink
                href={entry.path}
                external={entry.external}
                onClick={closeMenus}
                className="flex items-center justify-between px-4 py-3 text-sm capitalize text-slate-700 transition hover:bg-[#f5f5f1] hover:text-[#0f3d2e]"
              >
                {entry.name}
                {entry.external && (
                  <i className="fi fi-rr-arrow-up-right text-xs opacity-50" />
                )}
              </NavLink>
            </li>
          )
        )}
      </ul>
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          solidNav
            ? "border-b border-black/5 bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[80rem] items-center justify-between gap-3 px-3 lg:px-5 tab-s:px-[4vw]">
          <Link href="/" onClick={closeMenus} className="relative z-10 shrink-0">
            <Image
              src={solidNav ? assets.logo_black : assets.logo_white}
              alt="Cardinal Torch"
              className="h-[48px] w-auto select-none transition-opacity duration-300 phone:h-9"
              priority
            />
          </Link>

          <nav className="min-w-0 flex-1 tab-s:hidden">
            <ul className="flex flex-nowrap items-center justify-center gap-0.5">
              {navItems.map((navItem) => {
                const active = isItemActive(navItem);
                const hasDropdown = Boolean(navItem.dropdown?.length);
                const isOpen = openMenu === navItem.name;

                return (
                  <li
                    key={navItem.name}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenMenu(navItem.name)}
                    onMouseLeave={() => {
                      if (hasDropdown) {
                        setOpenMenu(null);
                        setOpenSubMenu(null);
                      }
                    }}
                  >
                    <NavLink
                      href={navItem.path}
                      className={`group flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium leading-none transition duration-200 ${
                        active
                          ? solidNav
                            ? "bg-primary/10 text-primary"
                            : "bg-white/15 text-white"
                          : solidNav
                            ? "text-slate-800 hover:bg-slate-100"
                            : "text-white hover:bg-white/10"
                      }`}
                    >
                      {navItem.name}
                      {hasDropdown && (
                        <i
                          className={`fi fi-rr-angle-small-down text-xs transition duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </NavLink>

                    <AnimatePresence>
                      {hasDropdown && isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-[calc(100%+8px)] z-50 -translate-x-1/2"
                        >
                          <div className="rounded-2xl border border-black/5 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                            {renderDropdownPanel(navItem)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/contact-us" className="tab-s:hidden">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ${
                  solidNav
                    ? "bg-[#0f3d2e] text-white hover:bg-primary"
                    : "bg-white text-[#0f3d2e] hover:bg-secondary hover:text-[#0f3d2e]"
                }`}
              >
                Contact Us
                <i className="fi fi-rr-arrow-small-right text-sm" />
              </motion.span>
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setNavIsOpen(true)}
              className={`tab-s:flex hidden h-10 w-10 items-center justify-center rounded-full transition ${
                solidNav
                  ? "bg-slate-100 text-slate-800 hover:bg-slate-200"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <i className="fi fi-rr-menu-burger text-lg" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {navIsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenus}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm tab-s:block hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 z-[70] hidden h-full w-[min(100vw,360px)] overflow-y-auto bg-[#0f3d2e] px-6 py-8 text-white tab-s:block"
            >
              <div className="mb-10 flex items-center justify-between">
                <Image
                  src={assets.logo_white}
                  alt="Cardinal Torch"
                  className="h-9 w-auto"
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeMenus}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <i className="fi fi-rr-cross text-lg" />
                </button>
              </div>

              <ul className="space-y-1">
                {navItems.map((navItem) => {
                  const hasDropdown = Boolean(navItem.dropdown?.length);
                  const mobileOpen = mobileOpenMenus[navItem.name];

                  return (
                    <li key={navItem.name}>
                      <div className="flex items-center justify-between">
                        <NavLink
                          href={navItem.path}
                          onClick={closeMenus}
                          className="block py-3 text-lg font-medium"
                        >
                          {navItem.name}
                        </NavLink>
                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => toggleMobileMenu(navItem.name)}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"
                          >
                            <i
                              className={`fi fi-rr-angle-small-down transition ${
                                mobileOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {hasDropdown && (
                        <motion.div
                          initial={false}
                          animate={{
                            height: mobileOpen ? "auto" : 0,
                            opacity: mobileOpen ? 1 : 0,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-l border-white/20 pb-3 pl-4">
                            {navItem.dropdown.map((entry) =>
                              entry.children ? (
                                <div key={entry.name} className="pt-2">
                                  <NavLink
                                    href={entry.path}
                                    onClick={closeMenus}
                                    className="block py-2 text-xs font-bold uppercase tracking-widest text-secondary"
                                  >
                                    {entry.name}
                                  </NavLink>
                                  {entry.children.map((child) => (
                                    <NavLink
                                      key={child.name}
                                      href={child.path}
                                      onClick={closeMenus}
                                      className="block py-2 text-sm capitalize text-white/85"
                                    >
                                      {child.name}
                                    </NavLink>
                                  ))}
                                </div>
                              ) : (
                                <NavLink
                                  key={entry.name}
                                  href={entry.path}
                                  external={entry.external}
                                  onClick={closeMenus}
                                  className="block py-2 text-sm capitalize text-white/85"
                                >
                                  {entry.name}
                                </NavLink>
                              )
                            )}
                          </div>
                        </motion.div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/contact-us"
                onClick={closeMenus}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-bold text-[#0f3d2e]"
              >
                Contact Us
                <i className="fi fi-rr-arrow-small-right" />
              </Link>

              <p className="mt-8 text-xs text-white/60">
                Redefining Africa&apos;s Commodity Supply Chain
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
