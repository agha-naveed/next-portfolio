import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import SiteHeader from "@/components/SiteHeader";
import { Heading, SlideGroup } from "@/components/Reveal";

const shots = (dir: string, n: number, ext: string, prefix = "") =>
  Array.from({ length: n }, (_, i) => `/${dir}/${prefix}${i + 1}.${ext}`);

const projects = [
  { name: "Vextor AI", line: "An IDE built for focus. Even offline.",
    built: [
      "Built the editor as an Electron desktop app with a React interface, so the whole IDE runs on your machine.",
      "Kept heavy work out of the UI thread by moving it into Go and Rust services, so typing stays responsive while the AI works.",
      "Designed the AI features to keep working with no connection, and sync account data through NeonDB when you are online.",
    ], url: "https://vextor.vercel.app", dark: true,
    images: shots("vextor", 5, "png"), tags: "React, Electron, GoLang, Rust, NeonDB" },
    { name: "Aura Tech Academy ERP", line: "A web ERP that runs a tech academy.",
    built: [
      "Built the web app on the MERN stack: a React front end on an Express and Node.js API, with MongoDB as the database.",
      "Secured the API with JWT, so every request is tied to a signed-in user.",
      "Used Recharts to turn academy data into charts, so figures read at a glance instead of as tables.",
    ], url: "", tall: true,
    images: shots("aura-erp", 4, "png"), tags: "MongoDB, Express.js, React, Node.js, JWT, Tailwind CSS, Recharts" },
  { name: "EchoUp", line: "A social platform with AI built in.",
    built: [
      "Split the product into a Next.js front end and a FastAPI service that runs the AI features.",
      "Used Redis to cache frequently read data, so feeds load quickly under repeat traffic.",
      "Handled auth and storage with Supabase, and packaged every service in Docker so the stack starts the same way everywhere.",
    ], url: "https://echoup.vercel.app",
    images: shots("echoup", 4, "jpg"), tags: "Next.js, Supabase, Redis, FastAPI, Docker" },
  { name: "Balti Bite", line: "Balti food, ordered from your phone.",
    built: [
      "Built the ordering API on Express and MongoDB, covering the menu, the cart and order tracking.",
      "Wrapped the React web app with Capacitor, so one codebase ships as a phone app instead of two.",
    ], url: "", phone: true,
    images: [...shots("balti-bite", 3, "jpg"), "/balti-bite/4.png"], tags: "MongoDB, Express.js, React, Node.js, Capacitor" },
  { name: "Apricot Disease Detection", line: "Helping farmers spot disease early.",
    built: [
      "Trained a YOLOv8 object-detection model in PyTorch to find disease in photos of apricot crops.",
      "Built the Python pipeline that turns a farmer's photo into a detection result.",
    ], url: "", images: [...shots("apricot-disease-detection", 3, "jpg")
  ] as string[],
    tags: "YOLOv8, Python, PyTorch, computer vision" },
    { name: "Online Quran Academy", line: "Islamic education, fast on any screen.",
    built: [
      "Hand-built the site in HTML, CSS and JavaScript with Tailwind and no framework, so pages stay light on slow connections.",
      "Laid it out mobile first, so it reads the same on a phone as on a desktop.",
    ], url: "https://www.hifzquranclasses.com/",
    images: shots("quran-academy", 4, "png", "full-"), tags: "HTML, CSS, JavaScript, Tailwind CSS" },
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
      <SiteHeader />

      <main id="top">
        <Hero />

        <Projects items={projects} />

        <section id="about" className="mx-auto max-w-5xl px-5 py-28">
          <Skills />

          <Heading className={`${h2} mt-28`}>Experience.</Heading>
          <SlideGroup className="mt-12"><ul className="divide-y divide-black/10">
            {jobs.map(([role, org, date]) => (
              <li key={org} data-slide className="grid gap-1 py-6 md:grid-cols-[1fr_auto]">
                <div><h3 className="text-xl font-semibold">{role}</h3><p className="text-soft">{org}</p></div>
                <p className="text-soft">{date}</p>
              </li>
            ))}
          </ul></SlideGroup>
          <Awards />
        </section>

        <section id="contact" className="bg-mist px-5 py-28 text-center">
          <Heading className={h2}>Let’s work together.</Heading>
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