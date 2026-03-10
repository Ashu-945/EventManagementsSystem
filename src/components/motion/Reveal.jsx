import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function Reveal({
  children,
  className,
  as = "div",
  variants = defaultVariants,
  initial = "hidden",
  whileInView = "visible",
  viewport = { once: true, amount: 0.25 },
  transition,
  delay = 0,
}) {
  const reduced = useReducedMotion();
  const Comp =
    typeof as === "string" ? (motion[as] ?? motion.div) : (as ?? motion.div);

  return (
    <Comp
      className={className}
      variants={reduced ? undefined : variants}
      initial={reduced ? false : initial}
      whileInView={reduced ? undefined : whileInView}
      viewport={reduced ? undefined : viewport}
      transition={
        reduced
          ? undefined
          : transition ?? { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }
      }
    >
      {children}
    </Comp>
  );
}

