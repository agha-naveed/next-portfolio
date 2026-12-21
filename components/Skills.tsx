"use client";
import { useRef, useState } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";
import { Heading } from "./Reveal";
import type { IconType } from "react-icons";
import {
  SiJavascript, SiTypescript, SiPython, SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, SiCapacitor, SiElectron,
  SiNodedotjs, SiExpress, SiFastapi, SiSqlalchemy, SiDrizzle, SiJsonwebtokens, SiPostgresql, SiMongodb, SiRedis,
  SiSupabase, SiNeon, SiCloudinary, SiGit, SiGithub, SiDocker, SiVercel, SiRailway,
} from "react-icons/si";
// generic icons for concepts that have no logo
import { LuArrowLeftRight, LuBoxes, LuKeyRound, LuNetwork, LuServerCog, LuShieldCheck, LuSparkles } from "react-icons/lu";
import { IoLogoCapacitor } from "react-icons/io5";

// black brand marks use the text colour
const groups: [string, [string, IconType, string?][]][] = [
  ["Languages", [["JavaScript", SiJavascript, "#e8c500"], ["TypeScript", SiTypescript, "#3178c6"], ["Python", Python, "#3776ab"], ["HTML", SiHtml5, "#e34f26"], ["CSS", SiCss, "#663399"]]],
  ["Frontend, mobile and desktop", [["React", SiReact, "#149eca"], ["Next.js", SiNextdotjs], ["Tailwind CSS", SiTailwindcss, "#06b6d4"], ["Capacitor", IoLogoCapacitor, "#119eff"], ["Electron", SiElectron, "#47848f"]]],
  ["Backend and ORMs", [["Node.js", SiNodedotjs, "#5fa04e"], ["Express.js", SiExpress], ["FastAPI", SiFastapi, "#009688"], ["SQLAlchemy", SiSqlalchemy, "#d71f00"], ["Drizzle ORM", SiDrizzle, "#6b8e00"]]],
  ["APIs and architecture", [["REST APIs", LuNetwork], ["WebSockets", LuArrowLeftRight], ["JWT", SiJsonwebtokens], ["OAuth 2.0", LuKeyRound], ["RBAC", LuShieldCheck], ["Monolith and microservices", LuBoxes]]],
  ["Data and storage", [["PostgreSQL", SiPostgresql, "#4169e1"], ["MongoDB", SiMongodb, "#47a248"], ["Redis", SiRedis, "#ff4438"], ["Supabase", SiSupabase, "#3fcf8e"], ["Neon", SiNeon, "#00b386"], ["Cloudinary", SiCloudinary, "#3448c5"]]],
  ["Tools and deployment", [["Git", SiGit, "#f05032"], ["GitHub", SiGithub], ["Docker", Docker, "#2496ed"], ["Vercel", SiVercel], ["Railway", SiRailway]]],
  ["AI and ML", [["LLM APIs", LuSparkles, "#7c3aed"], ["ML model serving", LuServerCog, "#009688"]]],
];

export default function Skills() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const first = useRef(true);

  // The icons slide up one after another: when the list first scrolls into view, and again on every tab switch.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const ul = list.current!;
      const isFirst = first.current;
      first.current = false;
      gsap.fromTo(ul.children, { opacity: 0, y: 48 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.06,
        scrollTrigger: isFirst ? { trigger: ul, start: "top 88%", once: true } : undefined,
      });
      unhide(ul);
    });
    return () => mm.revert();
  }, { dependencies: [active], scope: list });
  return (
    <div className="text-center">
      <Heading className="text-4xl font-semibold tracking-tight md:text-6xl">What I build with.</Heading>
      <div className="mt-10 inline-flex flex-wrap justify-center gap-1 rounded-3xl bg-mist p-1.5">
        {groups.map(([group], i) => (
          <button key={group} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${i === active ? "bg-white shadow-md" : "text-soft hover:text-ink"}`}>
            {group}
          </button>
        ))}
      </div>
      <ul ref={list} className="pre-icons mt-14 flex min-h-72 flex-wrap content-center items-center justify-center gap-x-6 gap-y-10 md:gap-x-14">
        {groups[active][1].map(([name, Icon, color]) => (
          <li key={name} className="flex w-28 flex-col items-center gap-5 md:w-32">
            <Icon aria-hidden className="size-16 transition-transform duration-300 hover:-translate-y-2 md:size-20" style={{ color }} />
            <span className="font-medium">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


function Python () { return <svg xmlns="http://www.w3.org/2000/svg" className="size-16 md:size-20" viewBox="0 0 256 255">
	<path d="M0 0h256v255H0z" fill="none" />
	<defs>
		<linearGradient id="SVGg39WleeP" x1="12.959%" x2="79.639%" y1="12.039%" y2="78.201%">
			<stop offset="0%" stopColor="#387eb8" />
			<stop offset="100%" stopColor="#366994" />
		</linearGradient>
		<linearGradient id="SVGlXoRkc4T" x1="19.128%" x2="90.742%" y1="20.579%" y2="88.429%">
			<stop offset="0%" stopColor="#ffe052" />
			<stop offset="100%" stopColor="#ffc331" />
		</linearGradient>
	</defs>
	<path fill="url(#SVGg39WleeP)" d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072M92.802 19.66a11.12 11.12 0 0 1 11.13 11.13a11.12 11.12 0 0 1-11.13 11.13a11.12 11.12 0 0 1-11.13-11.13a11.12 11.12 0 0 1 11.13-11.13" />
	<path fill="url(#SVGlXoRkc4T)" d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897m34.114-19.586a11.12 11.12 0 0 1-11.13-11.13a11.12 11.12 0 0 1 11.13-11.131a11.12 11.12 0 0 1 11.13 11.13a11.12 11.12 0 0 1-11.13 11.13" />
</svg>
}

function Docker() {
  return <svg xmlns="http://www.w3.org/2000/svg" className="size-16 md:size-20" viewBox="0 0 1251.74 754.67">
  <path d="M0 0h1251.74v754.67H0z" fill="none" />
  <path fill="#101010" d="M1077.76 0c-75.81 0-137.27 61.46-137.27 137.27C940.48 61.46 879.02 0 803.21 0H629.23v110.51c0 84.77 68.72 153.49 153.49 153.49h86.97v82.26h-84.37c-131.59 0-238.28-106.66-238.28-238.25V0H223.46C100.04 0 0 100.03 0 223.43v307.8c0 123.4 100.04 223.43 223.46 223.43h561.87c123.42 0 223.46-100.03 223.46-223.43V264h89.46c84.77 0 153.49-68.72 153.49-153.49V0z" />
</svg>
}