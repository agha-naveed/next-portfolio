"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const out = [0.16, 1, 0.3, 1] as const;
const inOut = [0.76, 0, 0.24, 1] as const;

// The `no-motion` class lets globals.css switch all of this off for people who prefer reduced motion.

/** A heading that rises out of a masked line. Plays once, when it scrolls into view. */
export function Rise({ children, className = "", delay = 0, as: Tag = "h2" }: {
  children: ReactNode; className?: string; delay?: number; as?: "h2" | "h3";
}) {
  return (
    <Tag className={className}>
      <span className="block overflow-hidden py-[0.12em] -my-[0.12em]">
        <motion.span
          className="no-motion block"
          initial={{ y: "115%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: out, delay }}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}

/** A screenshot frame that is wiped open from the top. Plays once, when it scrolls into view. */
export function Wipe({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`no-motion ${className}`}
      // The open state has negative insets so the frame's drop shadow is not clipped once it has finished.
      initial={{ clipPath: "inset(0rem 0rem 100% 0rem)" }}
      whileInView={{ clipPath: "inset(-4rem -4rem -4rem -4rem)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.1, ease: inOut }}
    >
      {children}
    </motion.div>
  );
}
