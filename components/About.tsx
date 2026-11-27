"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const text = "I’m a full-stack developer who loves turning complex ideas into fast, reliable products. From frontend precision to backend systems and AI, I build software that merges aesthetics with functionality.";
const stats = [["50+", "Projects built"], ["3+", "Years learning"], ["10+", "Technologies"]];

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
    const o = useTransform(p, range, [0.15, 1]);
    return <motion.span style={{ opacity: o }} className="mr-[0.25em] inline-block">{w}</motion.span>;
}

export default function About() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
    const words = text.split(" ");
    return (
        <section id="about" className="px-6 md:px-10 py-28 border-t border-white/10">
            <p className="font-mono text-sm text-[#5b8cff] mb-8">04 — About</p>
            <div ref={ref}>
                <p className="max-w-5xl text-3xl md:text-6xl font-semibold tracking-tighter leading-[1.1]">
                    {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
                </p>
            </div>
            <div className="mt-20 grid grid-cols-3 border-t border-white/15">
                {stats.map(([v, l]) => (
                    <div key={l} className="pt-6">
                        <div className="text-4xl md:text-7xl font-semibold tracking-tighter">{v}</div>
                        <div className="mt-2 text-sm text-white/50">{l}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
