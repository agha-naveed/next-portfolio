import Image from "next/image";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";

const shots = (dir: string, n: number, ext: string, prefix = "") =>
  Array.from({ length: n }, (_, i) => `/${dir}/${prefix}${i + 1}.${ext}`);

const projects = [
  { name: "Vextor AI", line: "An IDE built for focus. Even offline.", url: "https://vextor.vercel.app", dark: true,
    images: shots("vextor", 5, "png"), tags: "React, Electron, GoLang, Rust, NeonDB" },
  { name: "EchoUp", line: "A social platform with AI built in.", url: "https://echoup.vercel.app",
    images: shots("echoup", 4, "jpg"), tags: "Next.js, Supabase, Redis, FastAPI, Docker" },
  { name: "Online Quran Academy", line: "Islamic education, fast on any screen.", url: "http://shiaquranpak.com/",
    images: shots("quran-academy", 4, "png", "full-"), tags: "HTML, CSS, JavaScript, Tailwind CSS" },
  { name: "Balti Bite", line: "Balti food, ordered from your phone.", url: "", phone: true,
    images: [...shots("balti-bite", 3, "jpg"), "/balti-bite/4.png"], tags: "MongoDB, Express.js, React, Node.js, Capacitor" },
  { name: "Apricot Disease Detection", line: "Helping farmers spot disease early.", url: "", images: [] as string[],
    tags: "YOLOv8, Python, PyTorch, computer vision" },
];

const jobs = [
  ["Full-Stack Developer", "Aura Technologies", "Oct 2025 to now"],
  ["Web Development Instructor", "Aura Tech Academy", "Mar 2025 to now"],
  ["Web Development Instructor", "Next Planner Academy", "Apr to Jul 2025"],
  ["Python Instructor", "CodeHub", "Oct 2024 to Feb 2025"],
];

const h2 = "text-center text-4xl font-semibold tracking-tight md:text-6xl";
const links = [["GitHub", "https://github.com/agha-naveed"], ["LinkedIn", "https://linkedin.com/in/agha-naveed"], ["X", "https://x.com/naveed_kazmi31"]];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-black/5 bg-white/75 backdrop-blur-xl">
        <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-5 text-sm">
          <a href="#top" className="font-semibold">Agha Naveed</a>
          <div className="flex gap-6"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        </nav>
      </header>

      <main id="top">
        <section className="px-5 pb-16 pt-20 text-center md:pt-28">
          <Image src="/dp.png" alt="Syed Naveed Abbas" width={112} height={112} priority className="mx-auto size-28 rounded-full object-cover" />
          <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-tighter md:text-8xl">Software, carefully made.</h1>
          <p className="mx-auto mt-6 max-w-xl text-xl text-soft md:text-2xl">Syed Naveed Abbas. Full-stack engineer building web, mobile and AI products.</p>
          <div className="mt-8 flex items-center justify-center gap-6">
            <a href="#work" className="rounded-full bg-blue px-6 py-3 text-white">See the work</a>
            <a href="#contact" className="text-blue hover:underline">Get in touch</a>
          </div>
        </section>

        <Projects items={projects} />

        <section id="about" className="mx-auto max-w-5xl px-5 py-28">
          <Skills />

          <h2 className={`${h2} mt-28`}>Experience.</h2>
          <ul className="mt-12 divide-y divide-black/10">
            {jobs.map(([role, org, date]) => (
              <li key={org} className="grid gap-1 py-6 md:grid-cols-[1fr_auto]">
                <div><h3 className="text-xl font-semibold">{role}</h3><p className="text-soft">{org}</p></div>
                <p className="text-soft">{date}</p>
              </li>
            ))}
          </ul>
          <Awards />
        </section>

        <section id="contact" className="bg-mist px-5 py-28 text-center">
          <h2 className={h2}>Let’s work together.</h2>
          <a href="mailto:syednaveedabs@gmail.com" className="mt-8 inline-block break-all text-xl text-blue hover:underline md:text-3xl">syednaveedabs@gmail.com</a>
        </section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-5 py-8 text-xs text-soft">
        <span>© {new Date().getFullYear()} Agha Naveed</span>
        <div className="flex gap-5">{links.map(([n, u]) => <a key={n} href={u}>{n}</a>)}</div>
      </footer>
    </>
  );
}
