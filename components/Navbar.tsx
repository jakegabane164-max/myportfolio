"use client";
import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import { Menu, X, ArrowUp } from "lucide-react";
import { site } from "@/data/site";

const links = [["home", "Home"], ["about", "About"], ["education", "Education"], ["certificates", "Certificates"], ["resume", "Resume"], ["projects", "Projects"], ["contacts", "Contacts"]];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    const onScroll = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <header className="neu fixed inset-x-0 top-0 z-20">
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="from-mocha to-caramel absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r" />
        <nav className="mx-auto flex max-w-[68rem] flex-wrap items-center justify-between px-5 py-3">
          <a href="#home" className="font-display text-xl font-bold">{site.initials}</a>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
          <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-row lg:pt-0`}>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
                  className={`relative block rounded-full px-3 py-1.5 ${active === id ? "text-caramel" : "text-slate-400 hover:text-white"}`}>
                  {active === id && <motion.span layoutId="nav" className="neu-in absolute inset-0 rounded-full" />}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      {top && <a href="#home" aria-label="Back to top" className="btn btn-main fixed right-5 bottom-5 z-20"><ArrowUp size={18} /></a>}
    </>
  );
}
