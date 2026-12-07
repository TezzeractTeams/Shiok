"use client";

import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/lib/site-data";

const AUTOPLAY_MS = 4000;
const slideCount = REVIEWS.length;
// Duplicate the list so the track can scroll past the end and snap back
// invisibly, giving a seamless infinite loop.
const LOOP_SLIDES = [...REVIEWS, ...REVIEWS];

export default function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [step, setStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const measure = () => {
      if (slideRef.current) setStep(slideRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    timer.current = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  // Once we've scrolled past the real slides, jump back to the start
  // without a transition so the loop feels continuous.
  useEffect(() => {
    if (index >= slideCount) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [index]);

  const activeDot = index % slideCount;

  function goTo(i: number) {
    setAnimate(true);
    setIndex(i);
  }

  return (
    <div className="mt-6">
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className={`flex ${animate ? "transition-transform duration-700 ease-out" : ""}`}
          style={{ transform: `translateX(-${index * step}px)` }}
        >
          {LOOP_SLIDES.map((review, i) => (
            <div
              key={`${review.name}-${i}`}
              ref={i === 0 ? slideRef : undefined}
              className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3"
            >
              <div className="relative flex h-full flex-col items-center rounded-[35px] bg-orange p-[35px] text-center text-white transition-transform duration-300 hover:-translate-y-2">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 flex h-20 w-20 items-center justify-center rounded-bl-[80px] rounded-tr-[35px] bg-cream text-orange"
                >
                  <img src="/images/review-quote.png" alt="" width={32} height={24} className="h-6 w-8" />
                </span>
                <h3 className="font-sans text-[25px] font-medium">
                  {review.name}
                </h3>
                <p className="mt-4 min-h-[120px] text-base leading-6">{review.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {REVIEWS.map((review, i) => (
          <button
            key={review.name}
            type="button"
            aria-label={`Go to review ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-3.5 w-3.5 rounded-full transition-all duration-300 ${
              i === activeDot ? "scale-125 bg-orange" : "bg-[#7a7a7a]/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
