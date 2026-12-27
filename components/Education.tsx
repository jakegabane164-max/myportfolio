"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { BookOpen, ChevronDown, GraduationCap, School } from "lucide-react";
import { education } from "@/data/site";

const icons = [BookOpen, School, GraduationCap];

export default function Education() {
  const [open, setOpen] = useState(education.length - 1);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 80%", "end 60%"] });

  return (
    <section id="education" className="wrap">
      <h2>Education</h2>
      <p className="mb-8 text-slate-400">Select a school level to see the details.</p>
      <ol ref={list} className="relative ml-4 space-y-6 pl-8 sm:ml-5 sm:pl-12">
        <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="from-caramel to-mocha absolute top-0 bottom-0 left-0 w-1 origin-top rounded-full bg-linear-to-b" />
        {education.map((e, i) => {
          const Icon = icons[i % icons.length];
          const active = open === i;
          return (
            <motion.li key={e.level} className="relative" initial={{ opacity: 0, x: 80, rotateX: -35 }} whileInView={{ opacity: 1, x: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <motion.span aria-hidden animate={{ scale: active ? 1.2 : 1, rotate: active ? 360 : 0 }}
                className={`neu absolute top-4 -left-[3.1rem] rounded-full p-2 sm:-left-[4.1rem] ${active ? "text-caramel" : "text-slate-400"}`}><Icon size={20} /></motion.span>
              <motion.button onClick={() => setOpen(active ? -1 : i)} aria-expanded={active} whileHover={{ x: 8, scale: 1.01 }} whileTap={{ scale: 0.98 }}
                className={`w-full cursor-pointer rounded-2xl p-5 text-left ${active ? "neu-in" : "neu"}`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-semibold">{e.level}</span>
                  <motion.span animate={{ rotate: active ? 180 : 0 }} className="text-caramel"><ChevronDown /></motion.span>
                </span>
                <span className="block text-slate-300">{e.school}</span>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.span className="block overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <span className="block pt-3 text-slate-400">{e.note}</span>
                      <span className="text-caramel block text-sm">{e.years}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
