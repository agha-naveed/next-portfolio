"use client";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  SiJavascript, SiTypescript, SiPython, SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, SiCapacitor, SiElectron,
  SiNodedotjs, SiExpress, SiFastapi, SiSqlalchemy, SiDrizzle, SiJsonwebtokens, SiPostgresql, SiMongodb, SiRedis,
  SiSupabase, SiNeon, SiCloudinary, SiGit, SiGithub, SiDocker, SiVercel, SiRailway,
} from "react-icons/si";
// generic icons for concepts that have no logo
import { LuArrowLeftRight, LuBoxes, LuKeyRound, LuNetwork, LuServerCog, LuShieldCheck, LuSparkles } from "react-icons/lu";

// black brand marks use the text colour
const groups: [string, [string, IconType, string?][]][] = [
  ["Languages", [["JavaScript", SiJavascript, "#e8c500"], ["TypeScript", SiTypescript, "#3178c6"], ["Python", SiPython, "#3776ab"], ["HTML", SiHtml5, "#e34f26"], ["CSS", SiCss, "#663399"]]],
  ["Frontend, mobile and desktop", [["React", SiReact, "#149eca"], ["Next.js", SiNextdotjs], ["Tailwind CSS", SiTailwindcss, "#06b6d4"], ["Capacitor", SiCapacitor, "#119eff"], ["Electron", SiElectron, "#47848f"]]],
  ["Backend and ORMs", [["Node.js", SiNodedotjs, "#5fa04e"], ["Express.js", SiExpress], ["FastAPI", SiFastapi, "#009688"], ["SQLAlchemy", SiSqlalchemy, "#d71f00"], ["Drizzle ORM", SiDrizzle, "#6b8e00"]]],
  ["APIs and architecture", [["REST APIs", LuNetwork], ["WebSockets", LuArrowLeftRight], ["JWT", SiJsonwebtokens], ["OAuth 2.0", LuKeyRound], ["RBAC", LuShieldCheck], ["Monolith and microservices", LuBoxes]]],
  ["Data and storage", [["PostgreSQL", SiPostgresql, "#4169e1"], ["MongoDB", SiMongodb, "#47a248"], ["Redis", SiRedis, "#ff4438"], ["Supabase", SiSupabase, "#3fcf8e"], ["Neon", SiNeon, "#00b386"], ["Cloudinary", SiCloudinary, "#3448c5"]]],
  ["Tools and deployment", [["Git", SiGit, "#f05032"], ["GitHub", SiGithub], ["Docker", SiDocker, "#2496ed"], ["Vercel", SiVercel], ["Railway", SiRailway]]],
  ["AI and ML", [["LLM APIs", LuSparkles, "#7c3aed"], ["ML model serving", LuServerCog, "#009688"]]],
];

export default function Skills() {
  const [active, setActive] = useState(0);
  return (
    <div className="text-center">
      <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">What I build with.</h2>
      <div className="mt-10 inline-flex flex-wrap justify-center gap-1 rounded-3xl bg-mist p-1.5">
        {groups.map(([group], i) => (
          <button key={group} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${i === active ? "bg-white shadow-md" : "text-soft hover:text-ink"}`}>
            {group}
          </button>
        ))}
      </div>
      <ul className="mt-14 flex min-h-72 flex-wrap content-center items-center justify-center gap-x-6 gap-y-10 md:gap-x-14">
        {groups[active][1].map(([name, Icon, color]) => (
          <li key={name} className="flex w-28 flex-col items-center gap-5 md:w-32">
            <Icon aria-hidden className="size-16 md:size-20" style={{ color }} />
            <span className="font-medium">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}