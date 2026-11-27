const row1 = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "FastAPI", "Electron"];
const row2 = ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Docker", "Python", "YOLOv8", "Rust", "GoLang", "Capacitor"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
    return (
        <div className="overflow-hidden py-3">
            <div className="flex w-max whitespace-nowrap" style={{ animation: `smq 45s linear infinite ${reverse ? "reverse" : ""}` }}>
                {[...items, ...items].map((t, i) => (
                    <span key={i} className="px-6 text-5xl md:text-7xl font-semibold tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.45)] hover:text-white hover:[-webkit-text-stroke:0] transition-colors">
                        {t}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function Skills() {
    return (
        <section id="skills" className="py-28 border-y border-white/10 overflow-hidden">
            <style>{`@keyframes smq { to { transform: translateX(-50%); } }`}</style>
            <div className="px-6 md:px-10 mb-14">
                <p className="font-mono text-sm text-[#5b8cff] mb-4">02 — Toolbox</p>
                <h2 className="text-5xl md:text-8xl font-semibold tracking-tighter">Skills</h2>
            </div>
            <Row items={row1} />
            <Row items={row2} reverse />
        </section>
    );
}
