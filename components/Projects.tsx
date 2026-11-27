"use client";
import { useState } from "react";
import Image from "next/image";

const projects = [
    { title: "Vextor AI", category: "Desktop IDE", url: "https://vextor.vercel.app",
      desc: "An intelligent desktop IDE built from scratch for speed, focus and local offline coding workflows with optimized native performance.",
      tags: ["React", "Electron.js", "GoLang", "Rust", "NeonDB", "TailwindCSS"],
      images: ["/vextor/1.png", "/vextor/2.png", "/vextor/3.png", "/vextor/4.png", "/vextor/5.png"] },
    { title: "EchoUp", category: "Social platform", url: "https://echoup.vercel.app",
      desc: "A social platform with built-in AI, immersive interactions and a backend designed for thousands of concurrent events.",
      tags: ["Next.js", "Supabase", "Redis", "FastAPI", "Cloudinary", "Docker"],
      images: ["/echoup/1.jpg", "/echoup/2.jpg", "/echoup/3.jpg", "/echoup/4.jpg"] },
    { title: "Online Quran Academy", category: "Website", url: "http://shiaquranpak.com/",
      desc: "A fast, responsive platform for online Quranic and Islamic education, built with HTML, CSS, JS and Tailwind, deployed on cPanel.",
      tags: ["HTML/CSS/JS", "TailwindCSS", "cPanel"],
      images: ["/quran-academy/full-1.png", "/quran-academy/full-2.png", "/quran-academy/full-3.png", "/quran-academy/full-4.png"] },
    { title: "Balti Bite", category: "Mobile app", url: "https://your-balti-bite-link.com", phone: true,
      desc: "A cloud kitchen app for ordering authentic Balti cuisine, powered by a MERN API and packaged as a native app with Capacitor.",
      tags: ["MongoDB", "Express.js", "React", "Node.js", "Capacitor", "Cloudinary"],
      images: ["/balti-bite/1.png", "/balti-bite/2.png", "/balti-bite/3.png", "/balti-bite/4.png"] },
    { title: "Apricot Disease Detection", category: "AI / Deep learning", url: "https://github.com/your-username/apricot-disease-detection",
      desc: "A YOLOv8 computer-vision system that detects and classifies diseases on apricot leaves and fruit so farmers can act early.",
      tags: ["YOLOv8", "Python", "PyTorch", "Computer Vision"],
      images: ["/apricot-detection/1.png", "/apricot-detection/2.png", "/apricot-detection/3.png"] },
];

function Card({ p, i }: { p: (typeof projects)[number]; i: number }) {
    const [idx, setIdx] = useState(0);
    return (
        <div className="lg:sticky mb-10 lg:mb-[12vh]" style={{ top: `${96 + i * 20}px` }}>
            <article className="grid lg:grid-cols-[1.35fr_1fr] rounded-3xl border border-white/10 bg-[#111113] overflow-hidden shadow-2xl shadow-black/60">
                <div className="relative bg-[#18181b] p-4 md:p-6">
                    <div className={`relative overflow-hidden rounded-xl border border-white/10 ${p.phone ? "aspect-[9/16] max-h-[520px] mx-auto" : "aspect-[16/10]"}`}>
                        <Image key={p.images[idx]} src={p.images[idx]} alt={`${p.title} screenshot ${idx + 1}`} fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover object-top" />
                    </div>
                    <div className="mt-4 flex justify-center gap-2">
                        {p.images.map((_, k) => (
                            <button key={k} onClick={() => setIdx(k)} aria-label={`Screenshot ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === idx ? "w-8 bg-[#5b8cff]" : "w-3 bg-white/25 hover:bg-white/50"}`} />
                        ))}
                    </div>
                </div>
                <div className="p-8 md:p-10 flex flex-col">
                    <div className="flex items-center justify-between font-mono text-xs text-white/40">
                        <span>{p.category}</span><span>0{i + 1} / 0{projects.length}</span>
                    </div>
                    <h3 className="mt-8 text-4xl md:text-5xl font-semibold tracking-tighter leading-[1]">{p.title}</h3>
                    <p className="mt-5 text-white/60 leading-relaxed">{p.desc}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {p.tags.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{t}</li>)}
                    </ul>
                    <a href={p.url} target="_blank" rel="noreferrer" className="group mt-auto pt-10 inline-flex items-center gap-3 text-lg font-medium hover:text-[#5b8cff] transition-colors">
                        View project <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                    </a>
                </div>
            </article>
        </div>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="px-6 md:px-10 py-28">
            <p className="font-mono text-sm text-[#5b8cff] mb-4">01 — Selected work</p>
            <h2 className="text-5xl md:text-8xl font-semibold tracking-tighter mb-16">Projects</h2>
            {projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </section>
    );
}
