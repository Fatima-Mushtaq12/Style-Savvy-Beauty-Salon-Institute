"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — luxurious scroll-in wrapper.
 * Fades + rises content as it enters the viewport. Respects reduced-motion.
 *
 * Props:
 *  - as: element/tag for the motion component (default "div")
 *  - delay: stagger delay in seconds
 *  - y: starting offset (px)
 *  - once: animate only the first time (default true)
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  once = true,
  className = "",
  ...rest
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
