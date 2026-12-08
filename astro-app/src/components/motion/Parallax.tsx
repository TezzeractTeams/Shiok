import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Empirical px-per-speed-unit used to translate Elementor's arbitrary
// "speed" slider values (as read from the live site's data-settings) into
// real pixel drift. Elementor's own formula isn't reproducible without its
// engine, so this is calibrated to match relative proportions between
// elements (a speed of 2.5 should drift noticeably more than 0.25) rather
// than exact px-for-px parity.
const SPEED_PX = 26;

// The live site's Elementor scroll effects (translate/rotate/scale) are
// configured desktop-only: on mobile, sections scroll as plain rigid blocks
// with no drift. Matching that avoids both the behavior mismatch and the
// shadow-smearing artifact these transforms caused on mobile Safari.
const DESKTOP_QUERY = "(min-width: 768px)";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

type ScaleMode = "sweep" | "bump";

type MotionProps = {
  children: ReactNode;
  className?: string;
  /** Elementor translateY speed; positive drifts down, negative drifts up as the page scrolls. */
  translateY?: number;
  /** Elementor translateX speed; positive drifts right, negative drifts left. */
  translateX?: number;
  /** Elementor rotateZ total sweep in degrees across the scroll range (sign = direction). */
  rotate?: number;
  /**
   * Elementor scale effect. "sweep" is a single from->to transition across
   * [rangeStart, rangeEnd] of scroll progress (their "out-in"/"in" style).
   * "bump" is a from->to->from arc across the full range (their "in-out-in").
   */
  scale?: { from: number; to: number; mode?: ScaleMode; rangeStart?: number; rangeEnd?: number };
};

export default function Motion({
  children,
  className,
  translateY,
  translateX,
  rotate,
  scale,
}: MotionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    translateY && isDesktop ? [-translateY * SPEED_PX, translateY * SPEED_PX] : [0, 0],
  );
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    translateX && isDesktop ? [-translateX * SPEED_PX, translateX * SPEED_PX] : [0, 0],
  );
  const rotateZ = useTransform(
    scrollYProgress,
    [0, 1],
    rotate && isDesktop ? [-rotate, rotate] : [0, 0],
  );

  const start = (scale?.rangeStart ?? 0) / 100;
  const end = (scale?.rangeEnd ?? 100) / 100;
  const mode: ScaleMode = scale?.mode ?? "sweep";
  const scaleValue = useTransform(
    scrollYProgress,
    mode === "bump" ? [0, 0.5, 1] : [start, end],
    scale && isDesktop
      ? mode === "bump"
        ? [scale.from, scale.to, scale.from]
        : [scale.from, scale.to]
      : mode === "bump"
        ? [1, 1, 1]
        : [1, 1],
    { clamp: true },
  );

  return (
    <motion.div
      ref={ref}
      style={{ y, x, rotate: rotateZ, scale: scale ? scaleValue : undefined }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Back-compat named exports used across the existing pages — thin wrappers
// over the single composable Motion component above.
export function ParallaxY({
  children,
  className,
  distance = 1,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  return (
    <Motion className={className} translateY={distance}>
      {children}
    </Motion>
  );
}

export function ParallaxScale({
  children,
  className,
  range = [0.95, 1.05],
  mode = "bump",
  rangeStart,
  rangeEnd,
}: {
  children: ReactNode;
  className?: string;
  range?: [number, number];
  mode?: ScaleMode;
  rangeStart?: number;
  rangeEnd?: number;
}) {
  return (
    <Motion
      className={className}
      scale={{ from: range[0], to: range[1], mode, rangeStart, rangeEnd }}
    >
      {children}
    </Motion>
  );
}

export function ParallaxRotate({
  children,
  className,
  degrees = 4,
}: {
  children: ReactNode;
  className?: string;
  degrees?: number;
}) {
  return (
    <Motion className={className} rotate={degrees}>
      {children}
    </Motion>
  );
}

export function ParallaxX({
  children,
  className,
  distance = 1,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  return (
    <Motion className={className} translateX={distance}>
      {children}
    </Motion>
  );
}

export type { MotionValue };
