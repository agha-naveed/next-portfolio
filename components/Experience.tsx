"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const jobs = [
    { role: "Full-Stack Developer", org: "Aura Technologies", date: "Oct 2025 — Now",
      points: ["Architected scalable full-stack apps focused on security, performance and maintainable design.", "Built backend APIs, auth, RBAC permissions, caching and database optimization.", "Deployed ML models through FastAPI and integrated them with Next.js."] },
    { role: "Web Development Instructor", org: "Aura Tech Academy", date: "Mar 2025 — Now",
      points: ["Delivered project-based training in MERN, Next.js and Tailwind CSS.", "Taught Git/GitHub, debugging and Vercel deployment.", "Mentored final-year projects across MERN, Android and deep learning."] },
    { role: "Web Development Instructor", org: "Next Planner Academy", date: "Apr — Jul 2025",
      points: ["Taught HTML, CSS and JavaScript through hands-on practice.", "Covered layouts, DOM manipulation and responsive design."] },
    { role: "Python Instructor", org: "CodeHub", date: "Oct 2024 — Feb 2025",
      points: ["Taught Python fundamentals and problem-solving.", "Guided students in building terminal applications."] },
];

export default function Experience() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <section id="experience" className="px-6 md:px-10 py-28">
            <p className="font-mono text-sm text-[#5b8cff] mb-4">03 — Career</p>
            <h2 className="text-5xl md:text-8xl font-semibold tracking-tighter mb-16">Experience</h2>
            <div className="border-t border-white/15">
                {jobs.map((j, i) => (
                    <div key={j.org + j.date} className="border-b border-white/15">
                        <button onClick={() => setOpen(open === i ? null : i)} className="group w-full grid md:grid-cols-[200px_1fr_auto] gap-2 md:gap-8 items-baseline py-8 text-left">
                            <span className="font-mono text-sm text-white/40">{j.date}</span>
                            <span>
                                <span className="block text-3xl md:text-5xl font-semibold tracking-tighter group-hover:text-[#5b8cff] transition-colors">{j.role}</span>
                                <span className="block mt-1 text-white/50">{j.org}</span>
                            </span>
                            <span className="text-3xl text-white/40 transition-transform" style={{ transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
                        </button>
                        <AnimatePresence initial={false}>
                            {open === i && (
                                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }}
                                    className="overflow-hidden md:ml-[232px] space-y-2 text-white/60 leading-relaxed">
                                    {j.points.map((p) => <li key={p} className="pb-1">— {p}</li>)}
                                    <li className="pb-8" />
                                </motion.ul>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    );
}
