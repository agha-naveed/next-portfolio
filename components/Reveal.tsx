"use client";
import { useRef, type ReactNode } from "react";
import { gsap, NO_PREF, SplitText, unhide, useGSAP } from "@/lib/anim";

type Tag = "div" | "h2" | "h3" | "article";

/**
 * Slide-up effect for text: each line slides up out of its own mask.
 * Lines are re-measured when the web font loads or the window resizes, so the mask always fits.
 */
export function slideUp(el: HTMLElement, vars: gsap.TweenVars = {}) {
  return SplitText.create(el, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      // Room under each line inside its mask, so descenders (the tail of "y" or "g") are not cut off.
      // Only the bottom needs it, and the matching negative margin keeps the line spacing unchanged.
      self.lines.forEach((line) => {
        const mask = line.parentElement as HTMLElement;
        mask.style.paddingBottom = "0.15em";
        mask.style.marginBottom = "-0.15em";
      });
      return gsap.fromTo(self.lines, { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.1, clearProps: "transform", ...vars });
    },
  });
}

/** A heading that slides up out of a mask, once, when it scrolls into view. Children must be plain text. */
export function Heading({ children, className = "", delay = 0, as: Tag = "h2" }: {
  children: string; className?: string; delay?: number; as?: "h2" | "h3";
}) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      slideUp(el, { delay, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      unhide(el);
    });
    return () => mm.revert();
  }, { scope: root });

  return <Tag ref={root} className={`pre-fade ${className}`}>{children}</Tag>;
}

/** A block that slides up and fades in, once, when it scrolls into view. */
export function Fade({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const root = useRef<HTMLDivElement>(null);
  const El = as as "div"; // all four tags take the same props here

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      gsap.fromTo(el, { opacity: 0, y: 48 }, {
        opacity: 1, y: 0, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <El ref={root} className={`pre-fade ${className}`}>{children}</El>;
}

/** Rows marked `data-slide` slide up one after another, once, when the group scrolls into view. */
export function SlideGroup({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      gsap.fromTo(el.querySelectorAll("[data-slide]"), { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.12,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <div ref={root} className={`pre-group ${className}`}>{children}</div>;
}
