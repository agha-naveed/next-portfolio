"use client";
import { useEffect, useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { gsap, NO_PREF } from "@/lib/anim";

/**
 * Lazy-loaded image that slides up inside its (overflow-hidden) frame the moment it has loaded.
 * next/image already loads it lazily, so this plays as the image arrives, not before.
 */
export default function SlideImage({ className = "", alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const done = useRef(false);

  function reveal() {
    const el = ref.current;
    if (!el || done.current) return;
    done.current = true;
    el.classList.remove("pre-img");
    if (window.matchMedia(NO_PREF).matches) {
      gsap.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" });
    }
  }

  // An image that finished loading before React attached onLoad (cached, or loaded during hydration) never fires it.
  useEffect(() => {
    if (ref.current?.complete) reveal();
  }, []);

  return <Image {...props} alt={alt} ref={ref} onLoad={reveal} className={`pre-img ${className}`} />;
}
