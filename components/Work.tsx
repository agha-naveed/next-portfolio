"use client";
import { useState } from "react";
import Image from "next/image";

const seq = (dir: string, n: number, ext: string, prefix = "") =>
  Array.from({ length: n }, (_, i) => `/${dir}/${prefix}${i + 1}.${ext}`);

const projects = [
  { title: "Vextor AI", kind: "Desktop IDE", url: "https://vextor.vercel.app", images: seq("vextor", 5, "png"),
    desc: "A desktop IDE built from scratch for speed, focus and offline coding.", tags: "React, Electron, GoLang, Rust, NeonDB, Tailwind CSS" },
  { title: "EchoUp", kind: "Social platform", url: "https://echoup.vercel.app", images: seq("echoup", 4, "jpg"),
    desc: "A social platform with built-in AI and a backend designed for thousands of concurrent events.", tags: "Next.js, Supabase, Redis, FastAPI, Cloudinary, Docker" },
  { title: "Online Quran Academy", kind: "Website", url: "http://shiaquranpak.com/", images: seq("quran-academy", 4, "png", "full-"),
    desc: "A fast, responsive site for online Quranic and Islamic education.", tags: "HTML, CSS, JavaScript, Tailwind CSS, cPanel" },
  { title: "Balti Bite", kind: "Mobile app", url: "", phone: true, images: [...seq("balti-bite", 3, "jpg"), "/balti-bite/4.png"],
    desc: "A cloud kitchen app for ordering authentic Balti food, packaged as a native app.", tags: "MongoDB, Express.js, React, Node.js, Capacitor" },
  { title: "Apricot Disease Detection", kind: "Computer vision", url: "", images: [] as string[],
    desc: "A YOLOv8 system that detects diseases on apricot leaves and fruit so farmers can act early.", tags: "YOLOv8, Python, PyTorch" },
];

export default function Work() {
  const [n, setN] = useState(0);
  const [shot, setShot] = useState(0);
  const p = projects[n];
  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {projects.map((x, i) => (
          <button key={x.title} aria-pressed={i === n} onClick={() => { setN(i); setShot(0); }}
            className={`rounded-full border-2 border-ink px-5 py-2 font-semibold ${i === n ? "bg-ink text-snow" : "hover:bg-glacier/40"}`}>
            {x.title}
          </button>
        ))}
      </div>
      <article className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className={`relative overflow-hidden rounded-2xl bg-glacier/40 ${p.phone ? "mx-auto aspect-[9/16] max-w-xs" : "aspect-[16/10]"}`}>
            {p.images.length ? (
              <Image key={p.images[shot]} src={p.images[shot]} alt={`${p.title}, screen ${shot + 1}`} fill sizes="(max-width:1024px) 100vw, 750px" className="object-cover object-top" />
            ) : (
              <p className="absolute inset-0 grid place-items-center font-display text-2xl font-bold">Screenshots coming soon</p>
            )}
          </div>
          <div className="mt-4 flex justify-center gap-3">
            {p.images.map((src, i) => (
              <button key={src} onClick={() => setShot(i)} aria-label={`Show screen ${i + 1}`}
                className={`relative h-12 w-16 overflow-hidden rounded-lg border-2 ${i === shot ? "border-apricot" : "border-transparent opacity-60"}`}>
                <Image src={src} alt="" fill sizes="64px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-ink/60">{p.kind}</p>
          <h3 className="mt-1 font-display text-3xl font-bold md:text-4xl">{p.title}</h3>
          <p className="mt-4 text-lg">{p.desc}</p>
          <p className="mt-4 text-ink/70">{p.tags}</p>
          {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-apricot px-6 py-3 font-semibold">Visit {p.title}</a>}
        </div>
      </article>
    </div>
  );
}
