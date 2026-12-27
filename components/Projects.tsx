"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Smartphone, Globe, Cpu, Github, X } from "lucide-react";
import Tilt from "./Tilt";
import { categories, projects, type Project } from "@/data/site";

const icons = { "Web Development": Globe, "Mobile Applications": Smartphone, "Hardware and IoT": Cpu };

function Thumb({ p }: { p: Project }) {
  const Icon = icons[p.category];
  return (
    <div className="relative grid aspect-[12/5] place-items-center overflow-hidden rounded-xl neu-in">
      {p.image ? <Image src={p.image} alt={`${p.name} preview`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain" /> : <motion.div aria-hidden whileHover={{ scale: 1.25, rotate: 8 }} className="neu text-caramel rounded-full p-5"><Icon size={40} /></motion.div>}
    </div>
  );
}

const Repo = ({ url }: { url?: string }) => url ? (
  <a href={url} target="_blank" rel="noreferrer" className="btn neu"><Github size={18} />GitHub Repository</a>
) : null;

export default function Projects() {
  const [filter, setFilter] = useState("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (selected) dialog.current?.showModal(); }, [selected]);

  return (
    <section id="projects" className="wrap">
      <h2>Projects</h2>
      <div className="mb-8 flex flex-wrap gap-2">
        {["All Projects", ...categories].map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`btn relative text-sm ${filter === c ? "text-caramel" : "neu"}`}>
            {filter === c && <motion.span layoutId="filter" className="neu-in absolute inset-0 rounded-full" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
        {projects.filter((p) => filter === "All Projects" || p.category === filter).map((p) => (
          <motion.article layout key={p.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <Tilt><div className="neu flex h-full flex-col gap-3 rounded-2xl p-4">
            <Thumb p={p} />
            <p className="text-sm text-caramel">{p.category}</p>
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className="grow text-slate-400">{p.summary}</p>
            <p className="text-sm text-slate-300">{p.tech.join(", ")}</p>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-main" onClick={() => setSelected(p)}>View Project</button>
              <Repo url={p.repo} />
            </div>
            </div></Tilt>
          </motion.article>
        ))}
        </AnimatePresence>
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)} aria-labelledby="project-title" className="bg-panel m-auto w-[min(34rem,92vw)] rounded-2xl p-6 text-white">
        {selected && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <button className="ml-auto block" onClick={() => dialog.current?.close()} aria-label="Close"><X /></button>
            <Thumb p={selected} />
            <h3 id="project-title" className="font-display text-2xl font-semibold">{selected.name}</h3>
            <p className="text-slate-300">{selected.details}</p>
            <p className="text-sm text-caramel">{selected.tech.join(", ")}</p>
            <div className="flex flex-wrap gap-2">
              {selected.demo && <a href={selected.demo} target="_blank" rel="noreferrer" className="btn btn-main">Open live demo</a>}
              <Repo url={selected.repo} />
            </div>
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
