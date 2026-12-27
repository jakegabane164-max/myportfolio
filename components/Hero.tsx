"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Code2, Database, Cpu, Terminal, Wifi, Server } from "lucide-react";
import { site } from "@/data/site";
import Socials from "./Socials";
import Tilt from "./Tilt";

function Typing() {
  const reduce = useReducedMotion();
  const [s, set] = useState({ role: 0, len: 0, del: false });
  const word = site.roles[s.role];
  useEffect(() => {
    if (reduce) return;
    const full = !s.del && s.len === word.length;
    const t = setTimeout(() => set((p) => {
      if (full) return { ...p, del: true };
      if (p.del && p.len === 0) return { role: (p.role + 1) % site.roles.length, len: 0, del: false };
      return { ...p, len: p.len + (p.del ? -1 : 1) };
    }), full ? 1500 : s.del ? 35 : 70);
    return () => clearTimeout(t);
  }, [s, word, reduce]);
  return (
    <p className="h-14 text-lg text-caramel sm:h-8">
      <span className="sr-only">{site.roles.join(", ")}</span>
      <span aria-hidden>{reduce ? site.roles[0] : word.slice(0, s.len)}|</span>
    </p>
  );
}

const tech = [
  [Code2, "4%", "16%"], [Database, "90%", "14%"], [Cpu, "48%", "7%"],
  [Terminal, "2%", "82%"], [Wifi, "55%", "86%"], [Server, "91%", "72%"],
] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden className="orb top-10 -left-20 bg-mocha" />
      {tech.map(([Icon, left, top], i) => (
        <span key={i} aria-hidden className="chip neu text-caramel" style={{ left, top, animationDelay: `${-i * 1.3}s` }}><Icon size={22} /></span>
      ))}
      <div aria-hidden className="orb right-0 bottom-10 bg-caramel" />
      <div className="wrap relative grid w-full items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 text-center sm:space-y-6 sm:text-left">
          <p className="text-lg text-slate-300">Hi, I’m</p>
          <h1 className="font-display text-[clamp(2.75rem,14vw,4.5rem)] leading-[1.05] font-bold sm:text-7xl lg:text-8xl">
            {["Jake Alfie", "D. Gabane"].map((w, i) => (
              <motion.span key={w} className="block" initial={{ opacity: 0, rotateX: -90, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ delay: i * 0.25, duration: 0.8 }}>
                <span className="name">{w}</span>
              </motion.span>
            ))}
          </h1>
          <p className="max-w-xl text-slate-400">I’m an Information Technology student passionate about software development, web technologies, and problem-solving.</p>
          <Typing />
          <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
            <a href="#projects" className="btn btn-main">View My Projects</a>
            <a href="#contacts" className="btn neu">Contact Me</a>
            <a href="/resume.pdf" download="Jake-Alfie-Gabane-Resume.pdf" className="btn neu">Download Resume</a>
          </div>
          <Socials />
        </div>
        <div className="order-first mx-auto lg:order-last">
          <Tilt float>
            <div className="relative p-5">
              <span aria-hidden className="ring3d" />
              <span aria-hidden className="ring3d ring3d-b" />
              <div className="neu relative size-[min(13rem,58vw)] rounded-full p-3 sm:size-80">
                <div className="portrait relative size-full overflow-hidden rounded-full">
                  <Image src={site.photo} alt={`Portrait of ${site.name}`} fill priority sizes="320px" className="object-cover" />
                </div>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-5 left-1/2 motion-safe:animate-bounce"><ChevronDown /></a>
    </section>
  );
}
