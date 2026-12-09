import Reveal from "@/components/motion/Reveal";
import { NAV_LINKS, SITE } from "@/lib/site-data";

const VISIT_US = [
  {
    address: "Lower Ground Floor, Colombo City Center",
    phone: "+94 77 0188889",
  },
  {
    address: "Level 5, One Galle Face Dr, Mall 00200",
    phone: "+94 77 0188889",
  },
  {
    address: "Plot No 1, Unit T-10, 01-11 Chaithya Rd, Port City Colombo 00100",
    phone: "+94 77 0188889",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#fde7d8]">
      <div className="h-[7px] w-full bg-orange" />
      <div className="mx-auto max-w-[1300px] px-6 py-20 md:px-10">
        <Reveal y={20} className="grid gap-10 md:grid-cols-[40%_22%_38%]">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-7 h-[161px] w-[231px]">
              <img
                src="/wp-content/uploads/2023/11/Isolation_Mode.webp"
                alt="Shiok! Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <p className="max-w-sm text-base leading-5 text-orange">
              Unwind, savor, and celebrate life at Shiok. Join us on a journey
              that transcends borders, bringing the vibrant tastes of
              Singapore to the heart of Colombo. For reservations and
              inquiries, contact us!
            </p>
          </div>

          <div className="flex flex-col items-center text-center md:block md:text-left">
            <ul className="space-y-3 font-sans text-base font-normal text-orange">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block transition-transform duration-200 hover:translate-x-1 hover:text-[#d4610f]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-heading text-[19px] font-semibold text-orange">
              Connect with us
            </p>
            <div className="mt-3 flex justify-center gap-5 md:justify-start">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-orange transition-opacity duration-300 hover:opacity-80"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 9H15V6h-1.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.1l.4-3H13v-1.1c0-.5.4-.9.9-.9z" />
                </svg>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-orange transition-opacity duration-300 hover:opacity-80"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </a>
            </div>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-block text-base font-normal text-orange underline-offset-2 hover:underline"
            >
              {SITE.email}
            </a>
          </div>

          <div className="text-center md:text-left">
            <p className="font-sans text-[20px] font-semibold text-orange">Visit Us</p>
            <ul className="mt-4 space-y-5">
              {VISIT_US.map((item) => (
                <li
                  key={item.address}
                  className="flex flex-col items-center gap-1 text-center md:flex-row md:items-start md:gap-3 md:text-left"
                >
                  <svg
                    className="mt-1 shrink-0 text-orange"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div className="grid flex-1 grid-cols-1 items-center gap-1 text-sm text-orange/90 md:grid-cols-[1fr_auto] md:gap-4">
                    <span>{item.address}</span>
                    <a href="tel:+94770188889" className="whitespace-nowrap font-normal text-orange">
                      {item.phone}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-heading font-semibold text-orange">Hours</p>
            <p className="mt-2 text-sm text-orange/90">
              {SITE.hours.split(":")[0]}:{" "}
              <span className="font-semibold">{SITE.hours.split(":")[1]}</span>
            </p>
          </div>
        </Reveal>
      </div>
      <div className="bg-[#e27527] px-6 py-3 text-[15px] text-[#ffe9d9] md:px-10">
        <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p>{SITE.copyright}</p>
          <p>All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
