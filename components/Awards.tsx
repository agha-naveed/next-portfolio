import { Heading, SlideGroup } from "./Reveal";

const years = [
  { year: "2025", wins: [
    ["Speed Programming", "Mega Tech Explosion, Public College Skardu", "1st place"],
    ["Apricot Disease Detection", "Uraan AI Techathon, Uraan Pakistan", "Nominee"],
  ] },
  { year: "2024", wins: [
    ["Speed Programming", "Tech Quest, University of Baltistan", "1st place"],
    ["Top Coder of UoBS", "Tech Expo, University of Baltistan", "Top Coder"],
  ] },
];

export default function Awards() {
  return (
    <section id="awards" className="mx-auto max-w-5xl py-24">
      <Heading className="text-center text-4xl font-semibold tracking-tight md:text-6xl">Honors.</Heading>
      <SlideGroup className="mt-16">
        {years.map((y) => (
          <div key={y.year} data-slide className="grid gap-4 border-t border-ink py-10 md:grid-cols-[14rem_1fr]">
            <h3 className="text-6xl font-semibold leading-none tracking-tighter md:text-8xl">{y.year}</h3>
            <ul className="divide-y divide-black/10">
              {y.wins.map(([title, event, result]) => (
                <li key={event} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5 first:pt-0 last:pb-0">
                  <div>
                    <h4 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h4>
                    <p className="mt-1 text-soft">{event}</p>
                  </div>
                  <span className={`rounded-full px-4 py-1.5 text-sm font-medium ${result === "Nominee" ? "bg-mist text-soft" : "bg-ink text-white"}`}>
                    {result}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </SlideGroup>
    </section>
  );
}