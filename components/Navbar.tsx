"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = ["Projects", "Skills", "Experience", "About", "Contact"];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <header className="fixed top-0 inset-x-0 z-[60] flex items-center justify-between px-6 md:px-10 h-20 text-white mix-blend-difference">
                <a href="#top" className="font-semibold tracking-tight text-lg">Agha Naveed</a>
                <button onClick={() => setOpen(!open)} className="text-sm font-medium uppercase tracking-widest">
                    {open ? "Close" : "Menu"}
                </button>
            </header>
            <AnimatePresence>
                {open && (
                    <motion.nav initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col justify-center px-6 md:px-16">
                        {links.map((l, i) => (
                            <motion.a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07 }}
                                className="group flex items-baseline gap-5 border-b border-white/10 py-4 text-5xl md:text-7xl font-semibold tracking-tighter text-white hover:text-[#5b8cff] transition-colors">
                                <span className="font-mono text-sm text-white/30">0{i + 1}</span>{l}
                            </motion.a>
                        ))}
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    );
}
