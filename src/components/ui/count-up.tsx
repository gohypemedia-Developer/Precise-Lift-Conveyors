"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

interface CountUpProps {
  /** Display value such as "25+", "500+" or "100%". The number counts up; any suffix stays fixed. */
  value: string;
  duration?: number;
  className?: string;
}

export function CountUp({ value, duration = 2, className }: CountUpProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  // Motion values update the DOM directly, so counting doesn't re-render React.
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, {
      duration,
      ease: [0.16, 1, 0.3, 1], // fast start, soft landing
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion, target, duration, count]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true" className="tabular-nums">
        <motion.span>{rounded}</motion.span>
        {suffix}
      </span>
    </span>
  );
}
