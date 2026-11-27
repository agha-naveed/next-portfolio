"use client";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

export default function Hero() {
    const x = useSpring(useMotionValue(600), { stiffness: 60, damping: 20 });
    const y = useSpring(useMotionValue(300), { stiffness: 60, damping: 20 });
    const glow = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(91,140,255,0.22), transparent 70%)`;
    const line = (t: string, d: number) => (
        <span className="block overflow-hidden">
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: d, ease: [0.76, 0, 0.24, 1] }} className="block">{t}</motion.span>
        </span>
    );
    return (
        <section id="top" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
            className="relative min-h-screen flex flex-col justify-end px-6 md:px-10 pb-12 pt-28 overflow-hidden">
            <motion.div style={{ background: glow }} className="absolute inset-0 pointer-events-none" />
            <div className="relative">
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="font-mono text-sm text-[#5b8cff] mb-6">
                    ● Full-stack engineer · AI architect · Gilgit-Baltistan
                </motion.p>
                <h1 className="text-[clamp(3.2rem,13vw,13rem)] font-semibold leading-[0.88] tracking-tighter uppercase">
                    {line("Agha", 0.1)}{line("Naveed", 0.25)}
                </h1>
                <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/15 pt-6">
                    <p className="max-w-lg text-lg text-white/60 leading-relaxed">
                        I design and build scalable web platforms, mobile apps and AI-powered systems, end to end.
                    </p>
                    <div className="flex items-center gap-3 text-sm text-white/50">
                        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>↓</motion.span> Scroll to explore
                    </div>
                </div>
            </div>
        </section>
    );
}
