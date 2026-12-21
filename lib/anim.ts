import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Animations only run inside this query, so reduced-motion visitors get the finished page. */
export const NO_PREF = "(prefers-reduced-motion: no-preference)";

/**
 * Elements start hidden through `pre-*` classes in globals.css, which stops a flash before hydration.
 * This drops those classes just before GSAP takes over, so GSAP reads clean values.
 */
export function unhide(root: Element) {
  [root, ...root.querySelectorAll("[class*='pre-']")].forEach((el) => {
    [...el.classList].filter((c) => c.startsWith("pre-")).forEach((c) => el.classList.remove(c));
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
