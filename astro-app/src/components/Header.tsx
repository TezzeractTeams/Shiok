import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site-data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b-2 border-white bg-cream"
    >
      <div className="mx-auto flex h-[75.5px] max-w-[1300px] items-center justify-between px-[17px] md:max-w-[1440px] md:-translate-x-[27px] md:px-0">
        <a
          href="/"
          className="relative z-10 block h-[78px] w-[78px] shrink-0 transition-transform duration-300 hover:scale-105 md:top-[33px] md:h-[97.5px] md:w-[97.5px]"
        >
          <img
            src="/wp-content/uploads/2024/03/Shick-Tag-_2_.webp"
            alt="Shiok! Logo"
            className="h-full w-full object-contain"
          />
        </a>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-[28px] w-[45px] items-center justify-center rounded-[5px] border border-orange text-orange transition-colors duration-300 hover:bg-orange hover:text-white lg:hidden md:h-10 md:w-10 md:rounded"
        >
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
            <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        {/* Desktop horizontal nav + right icons */}
        <div className="hidden items-center gap-6 md:relative md:-top-[7px] md:flex md:gap-10 lg:gap-[143px]">
          <nav aria-label="Main menu" className="hidden lg:block">
            <ul className="flex items-center gap-[30px] font-sans text-[17px] font-normal text-orange">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative -mx-[15px] -my-[20px] inline-block px-[15px] py-[20px] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-orange after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-[22px]">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-[25px] w-[25px] items-center justify-center text-orange transition-opacity duration-300 hover:opacity-75"
            >
              <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={`tel:${SITE.phone}`}
              aria-label="Call us"
              className="flex h-[25px] w-[25px] items-center justify-center text-orange transition-opacity duration-300 hover:opacity-75"
            >
              <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Slide-in drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Main menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed left-0 top-0 z-50 h-full w-72 max-w-[80%] bg-cream px-8 py-8 shadow-xl sm:w-80"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="mb-10 rounded border border-orange px-3 py-1 text-sm font-semibold text-orange transition-colors duration-300 hover:bg-orange hover:text-white"
              >
                X
              </button>
              <motion.ul
                className="space-y-6 font-heading text-lg font-medium text-orange"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
                }}
              >
                {NAV_LINKS.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      show: { opacity: 1, x: 0 },
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="inline-block transition-transform duration-200 hover:translate-x-1"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
