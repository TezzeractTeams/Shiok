import type { ReactNode } from "react";

/**
 * The live site has no entrance/fade-in animations anywhere (confirmed via
 * Elementor's data-settings: only continuous scroll-linked "Motion Effects"
 * exist, never the "Animation" fade/slide-in feature). So this is now a
 * plain, non-animated wrapper kept only so call sites don't need to change —
 * all real motion lives in Parallax.tsx, calibrated to the site's actual
 * per-element scroll speeds.
 */
type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
};

export default function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}

export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  once?: boolean;
}) {
  return <div className={className}>{children}</div>;
}
