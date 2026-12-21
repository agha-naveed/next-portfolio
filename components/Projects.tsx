"use client";
import { useState } from "react";
import Image from "next/image";
import { Fade, Heading } from "./Reveal";
import SlideImage from "./SlideImage";
import ScrollShot from "./ScrollShot";

export type Project = { name: string; line: string; built: string[]; url: string; tags: string; images: string[]; phone?: boolean; dark?: boolean; tall?: boolean };

function Row({ p, flip }: { p: Project; flip: boolean }) {
  const [n, setN] = useState(0);
  const has = p.images.length > 0;
  return (
    <Fade as="article" className={`grid items-center gap-8 ${has ? "lg:grid-cols-5 lg:gap-14" : "rounded-3xl bg-mist p-8 md:p-12"}`}>
      {has && (
        <div className={`min-w-0 lg:col-span-3 ${flip ? "lg:order-2" : ""}`}>
          <div className={p.phone ? "rounded-3xl bg-mist py-8" : "overflow-hidden rounded-2xl border border-black/10 shadow-2xl shadow-black/10"}>
            {!p.phone && (
              <div aria-hidden className="flex gap-1.5 bg-mist px-4 py-3">
                {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-black/15" />)}
              </div>
            )}
            <div className={`relative overflow-hidden ${p.tall ? "scrollshot" : ""} ${p.phone ? "mx-auto aspect-[9/19] w-56 rounded-[2rem] border-8 border-ink" : "aspect-[16/10]"}`}>
              {p.tall ? (
                <ScrollShot key={p.images[n]} src={p.images[n]} alt={`${p.name}, screen ${n + 1}`} sizes="(max-width:1024px) 100vw, 660px" />
              ) : (
                <div className="relative size-full">
                  <SlideImage key={p.images[n]} src={p.images[n]} alt={`${p.name}, screen ${n + 1}`} fill sizes="(max-width:1024px) 100vw, 660px" className="object-cover object-top" />
                </div>
              )}
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {p.images.map((src, i) => (
              <button key={src} onClick={() => setN(i)} aria-label={`Show screen ${i + 1}`} aria-pressed={i === n}
                className={`relative h-11 w-16 overflow-hidden rounded-lg ring-2 ${i === n ? "ring-blue" : "ring-transparent opacity-50 hover:opacity-100"}`}>
                <Image src={src} alt="" fill sizes="64px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={has ? "lg:col-span-2" : ""}>
        <Heading as="h3" delay={0.1} className="text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</Heading>
        <p className="mt-3 text-xl text-soft">{p.line}</p>
        <h4 className="mt-8 text-sm font-semibold">What I engineered</h4>
        <ul className="mt-3 space-y-3 leading-relaxed text-ink/80">
          {p.built.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue" />
              {b}
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-black/10 pt-4 text-sm text-soft">{p.tags}</p>
        {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-ink px-6 py-2.5 text-white">Visit site</a>}
      </div>
    </Fade>
  );
}

export default function Projects({ items }: { items: Project[] }) {
  return (
    <section id="work" className="mx-auto max-w-6xl space-y-28 px-5 py-20">
      <Heading className="text-center text-4xl font-semibold tracking-tight md:text-6xl">Selected work.</Heading>
      {items.map((p, i) => <Row key={p.name} p={p} flip={i % 2 === 1} />)}
    </section>
  );
}
