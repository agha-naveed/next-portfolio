"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, NO_PREF, ScrollTrigger, useGSAP } from "@/lib/anim";

/**
 * A full-page screenshot shown through a fixed-size frame (the parent, which must clip its overflow).
 * Once loaded it slides up into the frame. Whenever the frame is in view, the page scrolls from top to bottom,
 * waits 2 seconds, then scrolls back up. Leaving the view resets it, so it plays again on the next visit.
 */
export default function ScrollShot({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const root = useRef<HTMLDivElement>(null); // slides up on load
  const img = useRef<HTMLImageElement>(null); // pans down and up
  const [loaded, setLoaded] = useState(false);

  // An image that finished loading before React attached onLoad (cached, or loaded during hydration) never fires it.
  useEffect(() => {
    if (img.current?.complete) setLoaded(true);
  }, []);

  useGSAP(() => {
    if (!loaded) return;
    const wrap = root.current!;
    const el = img.current!;
    const frame = wrap.parentElement!;
    wrap.classList.remove("pre-img");

    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      gsap.fromTo(wrap, { yPercent: 100 }, { yPercent: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" });

      const distance = () => Math.max(0, el.offsetHeight - frame.clientHeight); // how far the page can scroll
      if (distance() <= 0) return;
      const d = gsap.utils.clamp(3, 9, distance() / 350); // about 350px per second, so long pages are not rushed

      const pan = gsap.timeline({ paused: true })
        .to(el, { y: () => -distance(), duration: d, ease: "power1.inOut" })
        .to(el, { y: 0, duration: d * 0.8, ease: "power1.inOut" }, "+=2"); // hold at the bottom for 2 seconds, then back up

      let first = true;
      ScrollTrigger.create({
        trigger: frame,
        start: "top 75%",
        end: "bottom 25%",
        onToggle: (self) => {
          if (self.isActive) {
            // The first run waits for the slide-up to finish.
            pan.delay(first ? 1.2 : 0.5).invalidate().restart(true);
            first = false;
          } else {
            pan.pause(0);
          }
        },
      });
    });
    return () => mm.revert();
  }, { dependencies: [loaded], scope: root });

  return (
    <div ref={root} className="pre-img">
      <Image
        ref={img}
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        style={{ width: "100%", height: "auto" }}
        className="block"
      />
    </div>
  );
}
