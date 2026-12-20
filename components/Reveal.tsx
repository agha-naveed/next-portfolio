"use client";
import { useRef, type ReactNode } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";

/** A heading that rises out of a masked line. Plays once, when it scrolls into view. */
export function Rise({ children, className = "", delay = 0, as: Tag = "h2" }: {
  children: ReactNode; className?: string; delay?: number; as?: "h2" | "h3";
}) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      gsap.fromTo(el.querySelector("span > span"), { yPercent: 115 }, {
        yPercent: 0, duration: 0.9, delay, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <Tag ref={root} className={className}>
      {/* Padding plus negative margin keep descenders visible inside the mask without moving the layout. */}
      <span className="block overflow-hidden py-[0.12em] -my-[0.12em]">
        <span className="pre-rise block">{children}</span>
      </span>
    </Tag>
  );
}

/** A screenshot frame that wipes open from the top. Plays once, when it scrolls into view. */
export function Wipe({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      // The open state has negative insets so the frame's drop shadow is not clipped when it finishes.
      gsap.fromTo(el, { clipPath: "inset(0rem 0rem 100% 0rem)" }, {
        clipPath: "inset(-4rem -4rem -4rem -4rem)", duration: 1.1, ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <div ref={root} className={`pre-wipe ${className}`}>{children}</div>;
}
