const items = ["1st Place — Speed Programming, Mega Tech Explosion 2025", "2× Champion — Tech Expo UB", "Instructor — Aura Tech Academy", "Instructor — CodeHub Skardu"];

export default function AchievementMarquee() {
    return (
        <div className="border-y border-white/10 py-5 overflow-hidden bg-[#5b8cff] text-black">
            <style>{`@keyframes amq { to { transform: translateX(-50%); } }`}</style>
            <div className="flex w-max whitespace-nowrap" style={{ animation: "amq 40s linear infinite" }}>
                {[...items, ...items].map((t, i) => (
                    <span key={i} className="text-xl md:text-2xl font-semibold tracking-tight px-8">{t}<span className="pl-16">✦</span></span>
                ))}
            </div>
        </div>
    );
}
