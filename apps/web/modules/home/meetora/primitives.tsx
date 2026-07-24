"use client";

import { type HTMLMotionProps, motion, useReducedMotion } from "framer-motion";
import { type ReactNode, useState } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade and rise once when the element enters the viewport. */
export function Reveal({
  delay = 0,
  y = 24,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay }}
      {...props}
    />
  );
}

/** Words slide up through a mask, one after another. Pass accentFrom to colour the tail. */
export function WordReveal({
  text,
  className,
  accentFrom,
  delay = 0,
  as = "span",
}: {
  text: string;
  className?: string;
  accentFrom?: number;
  delay?: number;
  as?: "span" | "h1" | "h2";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            style={accentFrom !== undefined && i >= accentFrom ? { color: "#E8603F" } : undefined}
            variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
            transition={reduce ? { duration: 0 } : { duration: 0.85, ease: EASE, delay: delay + i * 0.06 }}>
            {w}
          </motion.span>
          {i < words.length - 1 && "\u00a0"}
        </span>
      ))}
    </Tag>
  );
}

/** Children stagger in when the list enters the viewport. Use with StaggerItem. */
export function Stagger({
  children,
  className,
  gap = 0.06,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}>
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ className, children, ...props }: HTMLMotionProps<"li">) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      className={className}
      variants={{ hidden: { opacity: 0, y: 18, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1 } }}
      transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
      {...props}>
      {children}
    </motion.li>
  );
}

/** Infinite horizontal loop. Renders the children twice; pauses on hover; static when reduced motion is on. */
export function Marquee({
  children,
  seconds = 40,
  reverse = false,
  className,
}: {
  children: ReactNode;
  seconds?: number;
  reverse?: boolean;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] ${className ?? ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div
        className="meetora-marquee-track flex w-max"
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: paused ? "paused" : "running",
        }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
