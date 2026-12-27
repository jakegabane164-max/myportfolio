"use client";
import { useState } from "react";
import { Code2, Monitor, Server, Database, Wrench, Paintbrush, Cpu, Lightbulb, Target, Star } from "lucide-react";
import { skills, projects } from "@/data/site";
import { motion } from "motion/react";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

const info = [
  ["Areas of Interest", Lightbulb, "", ["Web development", "Software development", "Mobile applications", "UI/UX design", "Database management"]],
  ["Career Goal", Target, "To become a skilled software developer who creates innovative, efficient, and user-friendly applications that solve real-world problems.", [] as string[]],
  ["Personal Strengths", Star, "A strong willingness to learn and improve.", ["Problem-solving", "Creativity", "Adaptability", "Attention to detail"]],
] as const;

const icons = [Code2, Monitor, Paintbrush, Server, Database, Cpu, Wrench];

export default function About() {
  const [pick, setPick] = useState("");
  const used = projects.filter((p) => p.tech.includes(pick)).map((p) => p.name);
  return (
    <section id="about" className="wrap">
      <Reveal>
        <h2>About Me</h2>
        <p className="max-w-3xl text-lg text-slate-300">I’m a Bachelor of Science in Information Technology student who enjoys turning everyday problems into working software. I’m passionate about programming, web development, mobile applications, and exploring technologies that create useful digital solutions.</p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {info.map(([title, Icon, text, chips], i) => (
          <motion.div key={title} initial={{ opacity: 0, rotateY: -60, y: 30 }} whileInView={{ opacity: 1, rotateY: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.6 }}>
            <Tilt>
              <div className="neu group h-full space-y-4 rounded-2xl p-5">
                <span className="neu-in text-caramel inline-block rounded-full p-3 transition-transform duration-700 group-hover:[transform:rotateY(360deg)]"><Icon size={26} /></span>
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                {text && <p className="text-slate-300">{text}</p>}
                <ul className="flex flex-wrap gap-2">
                  {chips.map((c, n) => (
                    <motion.li key={c} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + n * 0.08 }}
                      whileHover={{ scale: 1.1, y: -3 }} whileTap={{ scale: 0.95 }} className="neu rounded-full px-3 py-1.5 text-sm">{c}</motion.li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      <h3 className="font-display mt-14 mb-5 text-2xl">Skills</h3>
      <p role="status" className="text-caramel mb-5 min-h-6">{!pick ? "Select a skill to see which projects use it." : used.length ? `${pick} is used in ${used.join(", ")}.` : `No listed project uses ${pick} yet.`}</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, list], i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={group} className={`neu rounded-2xl p-6`}>
              <h4 className="mb-4 flex items-center gap-2 font-semibold"><Icon className="text-caramel" size={20} />{group}</h4>
              <ul className="flex flex-wrap gap-3">
                {list.map((s) => (
                  <li key={s}>
                    <button onClick={() => setPick(pick === s ? "" : s)} aria-pressed={pick === s}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition hover:-translate-y-0.5 ${pick === s ? "neu-in text-caramel" : "neu"}`}>
                      <span aria-hidden className="bg-mocha size-1.5 rounded-full" />{s}
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
