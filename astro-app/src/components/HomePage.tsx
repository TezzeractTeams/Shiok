import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Motion, { ParallaxScale } from "@/components/motion/Parallax";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import {
  GALLERY_PHOTOS,
  MENU_HIGHLIGHTS,
  OUTLETS,
  SITE,
} from "@/lib/site-data";

export default function HomePage() {
  const menuRef = useRef<HTMLElement>(null);
  const { scrollYProgress: menuProgress } = useScroll({
    target: menuRef,
    offset: ["start end", "end start"],
  });
  const menuTextY = useTransform(menuProgress, [0, 1], [-82, 52]);
  const menuTextYMirror = useTransform(menuProgress, [0, 1], [82, -52]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-visible px-[10px] pb-0 pt-5 md:px-10">
        {/* Merlion sketch background — real Elementor placement: no-repeat, native aspect ratio,
            positioned ~56% from the left of the full (unboxed) section, flush with the section's top */}
        <div
          className="pointer-events-none absolute left-[56.3%] top-0 aspect-[427/854] w-[clamp(180px,22vw,427px)]"
          aria-hidden="true"
        >
          <img
            src="/wp-content/uploads/2023/11/84b5e01017a6a6767efb0f276c631647-1-_1_.webp"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>

        <div className="relative mx-auto max-w-[1280px]">
          {/* Hero Wordmark & Food Plate 3-Layer Sandwich */}
          <div className="relative mx-auto w-full max-w-[910px]">
            {/* Layer 1 (z-0): Thick solid orange brush lettering (behind plate) */}
            <div className="relative z-0 mx-auto w-[90%] md:w-full">
              <img
                src="/wp-content/uploads/2023/11/Logo-2048x1050.webp"
                alt="Shiok!"
                className="h-auto w-full select-none object-contain"
              />
            </div>

            {/* Layer 2 (z-10): Circular Food Plate */}
            {/* Overlaps the bottom of the wordmark and extends down into the orange panel */}
            <Motion
              scale={{ from: 1.0, to: 0.9, mode: "sweep" }}
              className="absolute left-1/2 top-[54%] z-10 transition-transform duration-100 w-[73%] max-w-[380px] -translate-x-1/2 sm:w-[66%] sm:max-w-[460px] md:top-[54%] md:w-[70%] md:max-w-[680px]"
            >
              <div className="relative aspect-square w-full rounded-full drop-shadow-none md:drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]">
                <img
                  src="/wp-content/uploads/2024/02/Shiok-Hainnanese-Chicken-Rice.webp"
                  alt="Hainanese chicken rice"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </Motion>

            {/* Layer 3 (z-20): Fine flowing calligraphic stroke overlay (aligned directly over Logo) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto w-[92%] md:w-full">
              <img
                src="/wp-content/uploads/2023/11/Logo-Stroke-2048x1050.webp"
                alt=""
                className="h-auto w-full select-none object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro banner */}
      <section className="relative z-0 px-[10px] pb-16 pt-[52px] sm:px-6 sm:pt-[76px] md:px-10 md:pt-[80px]">
        <div className="mx-auto max-w-[1280px] rounded-[35px] bg-orange px-6 pb-10 pt-[155px] text-white sm:px-10 sm:pt-[270px] md:px-12 md:pb-11 md:pt-[110px]">
          <div className="grid gap-8 md:grid-cols-[1fr_500px_1fr] md:items-center">
            <h1 className="text-center font-script text-[46px] leading-[1.08] sm:text-[60px] md:text-left md:text-[72px]">
              Authentic
              <br />
              Singapore
            </h1>
            <div className="hidden md:block" aria-hidden="true" />
            <div className="flex justify-center md:justify-end">
              <p className="max-w-[310px] text-center text-[15px] leading-[23px] text-white/95 md:text-right md:leading-[24px]">
                Indulge your senses in the vibrant flavours of Singapore
                right here in Colombo. We bring you an authentic and
                delightful culinary journey that captures the essence of
                Singaporean cuisine.
              </p>
            </div>
          </div>
          <div className="mt-6 flex justify-center md:mt-[76px]">
            <a
              href="/shop"
              className="rounded-[15px] border border-white px-[50px] py-[12px] text-base font-normal text-white transition-colors duration-300 hover:bg-white hover:text-orange"
            >
              Order Now
            </a>
          </div>
        </div>
      </section>

      {/* Visit us */}
      <section id="visit-us" className="px-6 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-[1300px]">
          <h2 className="text-center font-script text-[52px] text-orange sm:text-[70px] md:text-[96px]">
            Visit us
          </h2>
          {/* Mobile: full-width photo on top, centered text below */}
          <div className="mt-10 grid gap-y-14 sm:hidden">
            {OUTLETS.map((outlet) => (
              <div key={outlet.name} className="text-center">
                <Motion className="relative h-[300px] w-full overflow-hidden rounded-[24px] shadow-md">
                  <img
                    src={outlet.image}
                    alt={outlet.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </Motion>
                <h3 className="mt-6 font-sans text-[21px] font-semibold leading-snug text-orange">
                  {outlet.name}
                </h3>
                <p className="font-sans text-[21px] font-normal text-orange">
                  {outlet.subtitle}
                </p>
                <p className="mx-auto mt-3 max-w-xs text-base leading-6 text-orange">
                  {outlet.description}
                </p>
              </div>
            ))}
          </div>

          {/* Tablet/desktop: thumbnail + text in a grid */}
          <div className="mt-10 hidden gap-x-8 gap-y-12 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {OUTLETS.map((outlet, i) => (
              <div key={outlet.name} className="flex items-start gap-5">
                <div className="relative h-36 w-36 shrink-0 sm:h-[182px] sm:w-[182px]">
                  <img
                    src={
                      i === 2
                        ? "/wp-content/uploads/2023/11/Rectangle-33.webp"
                        : "/wp-content/uploads/2023/11/Rectangle-34.webp"
                    }
                    alt=""
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-contain"
                  />
                  <Motion
                    rotate={i === 2 ? 4 : -4}
                    className="relative h-full w-full overflow-hidden rounded-[24px] shadow-md"
                  >
                    <img
                      src={outlet.image}
                      alt={outlet.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </Motion>
                </div>
                <div>
                  <h3 className="font-sans text-[21px] font-semibold leading-snug text-orange">
                    {outlet.name}
                  </h3>
                  <p className="font-sans text-[21px] font-normal text-orange">
                    {outlet.subtitle}
                  </p>
                  <p className="mt-3 max-w-xs text-base leading-6 text-orange">
                    {outlet.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section ref={menuRef} className="px-6 pt-12 pb-16 md:px-10">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[35px] bg-orange px-6 pb-6 pt-16 text-white sm:px-10 md:px-14 md:pb-[306px]">
          <Motion
            scale={{ from: 1, to: 1.4, mode: "sweep", rangeStart: 25, rangeEnd: 85 }}
            className="pointer-events-none absolute right-[4%] bottom-[26%] -rotate-6 select-none whitespace-nowrap text-right font-script text-[4rem] leading-[0.9] text-white/5 sm:text-[6rem] md:text-[8.25rem]"
          >
            Singaporean
            <br />
            Delicacy
          </Motion>
          <div className="relative z-10">
            <Motion translateY={0.01} className="text-center">
              <h2 className="font-script text-[70px] sm:text-[85px] md:text-[96px]">Menu</h2>
            </Motion>

            {/* Desktop: intro paragraph + button */}
            <div className="mt-4 hidden text-right md:block md:pl-[300px] md:pr-[100px]">
              <Motion translateX={2}>
                <p className="text-base leading-6">
                  At Shiok, we take pride in presenting a rich tapestry of
                  Singaporean and Fusion dishes. Our menu showcases an exquisite
                  array of Rice, Noodles, and Specials that promise to tantalize
                  your taste buds. From traditional favorites to innovative
                  fusion creations, each dish is crafted with passion and
                  authenticity.
                </p>
              </Motion>
              <a
                href="/shop"
                className="mt-6 inline-block rounded-[15px] border-[1.5px] border-cream px-[50px] py-[13px] text-base font-normal text-cream transition-colors duration-300 hover:bg-cream hover:text-orange"
              >
                Explore our Menu
              </a>
            </div>

            {/* Mobile: Noodles (text only), then Fried Rice / Rice (text + image) */}
            <div className="mt-10 space-y-8 md:hidden">
              <div>
                <h3 className="font-sans text-[19px] font-semibold">{MENU_HIGHLIGHTS[0].title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/95">{MENU_HIGHLIGHTS[0].description}</p>
              </div>
              <div className="flex flex-row-reverse items-start gap-4">
                <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full shadow-lg">
                  <img
                    src={MENU_HIGHLIGHTS[1].image}
                    alt={MENU_HIGHLIGHTS[1].title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-sans text-[19px] font-semibold">{MENU_HIGHLIGHTS[1].title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/95">{MENU_HIGHLIGHTS[1].description}</p>
                </div>
              </div>
            </div>
          </div>
          {/* Diagonal cream divider */}
          <svg
            viewBox="0 0 1280 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-[120px] w-full md:h-[400px]"
            aria-hidden="true"
          >
            <polygon points="0,0 1280,420 0,420" fill="#fff4ee" />
          </svg>
        </div>

        {/* Mobile: third item overlapping the cut, then the button */}
        <div className="relative z-20 -mt-6 px-0 md:hidden">
          <div className="flex items-start gap-4 text-orange">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full shadow-lg">
              <img
                src={MENU_HIGHLIGHTS[2].image}
                alt={MENU_HIGHLIGHTS[2].title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-sans text-[19px] font-semibold">{MENU_HIGHLIGHTS[2].title}</h3>
              <p className="mt-2 text-sm leading-6">{MENU_HIGHLIGHTS[2].description}</p>
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <a
              href="/shop"
              className="rounded-[15px] border-[1.5px] border-orange px-[50px] py-[13px] text-base font-normal text-orange transition-colors duration-300 hover:bg-orange hover:text-cream"
            >
              Explore the Menu
            </a>
          </div>
        </div>

        {/* Desktop: staggered category plates sitting along the diagonal cut */}
        <div className="relative z-10 mx-auto -mt-[180px] hidden max-w-[1200px] md:-mt-[276px] md:block">
          <div className="grid gap-10 sm:grid-cols-3">
            {MENU_HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={item.title}
                style={{ y: i === 0 ? menuTextY : i === 2 ? menuTextYMirror : 0 }}
                className={`text-center ${
                  i === 0
                    ? "md:-mt-[250px]"
                    : i === 1
                    ? "md:-mt-[132px]"
                    : "md:mt-0"
                }`}
              >
                <div className={`mx-auto h-48 w-48 sm:h-56 sm:w-56 md:h-60 md:w-60 ${i === 1 ? "scale-[0.92]" : ""}`}>
                  <Motion
                    scale={{ from: 0.946, to: 1.046, mode: "sweep" }}
                    className="relative h-full w-full overflow-hidden rounded-full drop-shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  </Motion>
                </div>
                <h3 className="mt-4 font-sans text-[21px] font-semibold text-orange">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-base leading-6 text-orange">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-orange px-6 py-20 text-cream md:px-10">
        <div className="mx-auto max-w-[1300px]">
          <Motion translateY={-0.5} className="text-center">
            <h2 className="font-script text-[55px] sm:text-[75px] md:text-[96px]">
              Our Story
            </h2>
          </Motion>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-[46%_1fr]">
            <Motion translateY={1} className="relative h-80 overflow-hidden rounded-[20px] shadow-lg sm:h-[445px]">
              <img
                src="/wp-content/uploads/2024/04/DSC04048.webp"
                alt="Shiok dishes"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <img
                src="/wp-content/uploads/2023/11/84b5e01017a6a6767efb0f276c631647-1-_1_.webp"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-25 brightness-125"
              />
              <Motion
                scale={{ from: 1, to: 1.06, mode: "sweep" }}
                className="pointer-events-none absolute bottom-3 left-3 h-28 w-64 select-none sm:h-[212px] sm:w-[440px]"
              >
                <img
                  src="/wp-content/uploads/2023/11/Group-114-_2_-1024x496.webp"
                  alt="Shiok!"
                  className="absolute inset-0 h-full w-full object-contain object-left-bottom drop-shadow"
                />
              </Motion>
            </Motion>
            <div className="space-y-5 text-center md:pl-5 md:pr-10 md:text-left">
              <p className="text-base leading-6">
                Established in 2018, Shiok Singaporean is a culinary
                destination that brings the authentic flavors of Singapore to
                Sri Lanka. Our story is rooted in a deep passion for seafood
                and Singaporean cuisine, cultivated over generations within
                the founding family.
              </p>
              <p className="text-base leading-6">
                Born into a family legacy in the seafood industry, our
                founder embarked on a transformative journey, forging a
                partnership with Ark Holdings Pte Ltd, a renowned Singaporean
                enterprise. This alliance, guided by the visionary leadership
                of Ark Holdings&rsquo; Chairman, Mr. Tai Toon Lim, paved the
                way for the creation of Shiok Singaporean.
              </p>
              <a
                href="/our-story"
                className="inline-block rounded-[15px] border border-cream px-[50px] py-[13px] text-base font-normal text-cream transition-colors duration-300 hover:bg-cream hover:text-orange"
              >
                View our Story...
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Follow us */}
      <section className="px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1300px]">
          {/* Desktop mosaic */}
          <div className="hidden md:block">
            {/* Row 1 */}
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                <h2 className="text-center font-script text-[55px] text-orange sm:text-[75px] md:text-[96px]">
                  Follow us
                </h2>
                <div className="mx-auto mt-8 max-w-[260px] space-y-5 font-sans text-[26px] font-light text-orange md:text-[30px]">
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between"
                  >
                    <span>Instagram</span>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-orange transition-transform duration-300 group-hover:scale-110">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between"
                  >
                    <span>Facebook</span>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-orange transition-transform duration-300 group-hover:scale-110">
                      <path d="M13.5 9H15V6h-1.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.1l.4-3H13v-1.1c0-.5.4-.9.9-.9z" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="md:col-span-3">
                <Motion
                  scale={{ from: 1, to: 1.06, mode: "sweep", rangeStart: 20, rangeEnd: 80 }}
                  className="relative h-[430px] overflow-hidden rounded-[15px] shadow-lg"
                >
                  <img src={GALLERY_PHOTOS[0]} alt="Shiok food" className="h-full w-full object-cover" />
                </Motion>
              </div>
              <div className="md:col-span-3">
                <Motion
                  scale={{ from: 1, to: 1.06, mode: "sweep", rangeStart: 20, rangeEnd: 80 }}
                  className="relative h-[430px] overflow-hidden rounded-[15px] shadow-lg"
                >
                  <img src={GALLERY_PHOTOS[1]} alt="Shiok food" className="h-full w-full object-cover" />
                </Motion>
              </div>
            </div>

            {/* Floating Shiok! script overlay across the mosaic */}
            <ParallaxScale
              range={[0.92, 1.08]}
              mode="sweep"
              className="pointer-events-none relative z-10 -my-[140px] mx-auto w-[72%] max-w-[800px] select-none"
            >
              <img
                src="/wp-content/uploads/2023/11/Group-67.webp"
                alt=""
                className="h-auto w-full object-contain drop-shadow"
              />
            </ParallaxScale>

            {/* Row 2 */}
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[416px] overflow-hidden rounded-[15px] shadow-lg">
                  <img src={GALLERY_PHOTOS[2]} alt="Shiok food" className="h-full w-full object-cover" />
                </Motion>
              </div>
              <div className="md:col-span-3">
                <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[416px] overflow-hidden rounded-[15px] shadow-lg">
                  <img src={GALLERY_PHOTOS[3]} alt="Shiok food" className="h-full w-full object-cover" />
                </Motion>
              </div>
              <div className="md:col-span-6">
                <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[416px] overflow-hidden rounded-[15px] shadow-lg">
                  <img src={GALLERY_PHOTOS[4]} alt="Shiok food" className="h-full w-full object-cover" />
                </Motion>
              </div>
            </div>
          </div>

          {/* Mobile: heading, links, then a flattened 2-up / full / 2-up gallery */}
          <div className="md:hidden">
            <h2 className="text-center font-script text-[55px] text-orange sm:text-[75px]">
              Follow us
            </h2>
            <div className="mx-auto mt-8 max-w-[260px] space-y-5 font-sans text-[26px] font-light text-orange">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between"
              >
                <span>Instagram</span>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-orange transition-transform duration-300 group-hover:scale-110">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between"
              >
                <span>Facebook</span>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-orange transition-transform duration-300 group-hover:scale-110">
                  <path d="M13.5 9H15V6h-1.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.1l.4-3H13v-1.1c0-.5.4-.9.9-.9z" />
                </svg>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[170px] overflow-hidden rounded-[15px] shadow-lg">
                <img src={GALLERY_PHOTOS[0]} alt="Shiok food" className="h-full w-full object-cover" />
              </Motion>
              <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[170px] overflow-hidden rounded-[15px] shadow-lg">
                <img src={GALLERY_PHOTOS[1]} alt="Shiok food" className="h-full w-full object-cover" />
              </Motion>
            </div>

            <div className="relative mt-4 h-[300px] overflow-hidden rounded-[15px] shadow-lg">
              <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="absolute inset-0">
                <img src={GALLERY_PHOTOS[2]} alt="Shiok food" className="h-full w-full object-cover" />
              </Motion>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
                <img
                  src="/wp-content/uploads/2023/11/Group-67.webp"
                  alt="Shiok!"
                  className="w-[80%] select-none object-contain drop-shadow"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[170px] overflow-hidden rounded-[15px] shadow-lg">
                <img src={GALLERY_PHOTOS[3]} alt="Shiok food" className="h-full w-full object-cover" />
              </Motion>
              <Motion scale={{ from: 1, to: 1.06, mode: "sweep" }} className="relative h-[170px] overflow-hidden rounded-[15px] shadow-lg">
                <img src={GALLERY_PHOTOS[4]} alt="Shiok food" className="h-full w-full object-cover" />
              </Motion>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-cream px-6 pb-24 pt-10 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center font-script text-[55px] text-orange sm:text-[75px] md:text-[96px]">
            Reviews
          </h2>
          <ReviewsCarousel />
        </div>
      </section>
    </>
  );
}
