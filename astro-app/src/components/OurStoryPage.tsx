import { motion, useScroll, useTransform } from "framer-motion";
import Motion, { ParallaxScale } from "@/components/motion/Parallax";
import {
  OUR_STORY_CLOSING,
  OUR_STORY_INTRO,
  OUR_STORY_TIMELINE,
} from "@/lib/site-data";

const TIMELINE_SCROLL = [0, 400, 800, 1200, 1600];

export default function OurStoryPage() {
  const { scrollY } = useScroll();
  const timelineDrift = [
    useTransform(scrollY, TIMELINE_SCROLL, [0, -10, -19, -21, -37], { clamp: true }),
    useTransform(scrollY, TIMELINE_SCROLL, [0, -10, -21, -30, -47], { clamp: true }),
  ];

  return (
    <>
      <section className="relative bg-orange px-6 pb-[9px] pt-[70px] text-cream md:px-10">
        <h1 className="text-center font-script text-[55px] leading-none sm:text-[65px] md:text-[72px]">
          Our Story
        </h1>
        <div className="mx-auto mt-10 max-w-[1040px] space-y-[14px] text-left">
          {OUR_STORY_INTRO.map((p, i) => (
            <p key={i} className="text-[18px] leading-[27px]">
              {p}
            </p>
          ))}
        </div>

        <div className="relative mx-auto mt-[146px] -mb-[35px] max-w-[927px] md:-translate-x-[41px]">
          <Motion translateY={1.35}>
            <Motion
              scale={{ from: 1, to: 1.05, mode: "sweep" }}
              className="relative h-72 overflow-hidden rounded-[24px] shadow-xl sm:h-[552px]"
            >
              <img
                src="/wp-content/uploads/elementor/thumbs/DSC04223-rvibh4ptp4fa6tbctcdgl5bbeoec2tgoq1z201yx10.webp"
                alt="Shiok dishes"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </Motion>
          </Motion>
          <img
            src="/wp-content/uploads/2023/11/Group-114-_2_-1024x496.webp"
            alt="Shiok!"
            className="pointer-events-none absolute -left-[63px] -top-[24px] z-10 w-44 object-contain drop-shadow sm:w-[264px]"
          />
          <Motion
            translateY={1.6}
            className="absolute -right-[65px] -top-[33px] z-10 hidden h-[303px] w-[286px] overflow-hidden rounded-[20px] shadow-2xl md:block"
          >
            <img
              src="/wp-content/uploads/2024/04/IMG-20180917-WA0006.jpg"
              alt="Chef John"
              className="h-full w-full object-cover"
            />
          </Motion>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] space-y-8 px-6 pt-[281px] md:px-0">
        {OUR_STORY_TIMELINE.map((block, i) => (
          <div key={i} className="grid items-center md:grid-cols-2">
            <motion.div
              style={{ y: timelineDrift[i] }}
              className={`relative mx-auto h-72 w-72 sm:h-[350px] sm:w-[369px] ${
                block.align === "right" ? "md:order-2" : ""
              }`}
            >
              <div
                className={`absolute inset-0 translate-x-4 -translate-y-[22px] rounded-[24px] bg-orange md:translate-x-10 ${
                  i % 2 === 0 ? "rotate-[-4deg]" : "rotate-[4deg]"
                }`}
              />
              <Motion
                rotate={i % 2 === 0 ? -4 : 4}
                className="relative h-full w-full overflow-hidden rounded-[24px] shadow-xl"
              >
                <img
                  src={block.image}
                  alt="Shiok story"
                  className="h-full w-full object-cover"
                />
              </Motion>
            </motion.div>
            <div
              className={`${block.align === "right" ? "md:order-1 md:px-[60px]" : "md:pl-[10px] md:pr-[60px]"}`}
            >
              <p className="relative -top-[18px] text-base leading-[23px] text-orange">
                {block.text}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden bg-orange px-6 py-[90px] text-cream md:px-10">
        <ParallaxScale
          range={[0.95, 1.08]}
          mode="sweep"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 select-none whitespace-nowrap font-script text-[9rem] text-white/10 sm:text-[22rem]"
        >
          Shiok!
        </ParallaxScale>
        <p className="relative mx-auto max-w-[1020px] text-center text-[18px] leading-[23px]">
          {OUR_STORY_CLOSING}
        </p>
      </section>
    </>
  );
}
