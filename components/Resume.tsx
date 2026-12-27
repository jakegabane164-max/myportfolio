import Image from "next/image";
import { Download, Eye } from "lucide-react";
import Reveal from "./Reveal";

export default function Resume() {
  return (
    <section id="resume" className="wrap">
      <h2>Resume</h2>
      <Reveal className="neu grid items-center gap-6 rounded-2xl p-4 sm:p-6 md:grid-cols-[1fr_1.2fr]">
        <Image src="/resume-preview.jpg" alt="Preview of my resume" width={827} height={1170} className="mx-auto h-auto w-full max-w-xs rounded-xl" />
        <div className="space-y-4">
          <p className="text-slate-300">My education, skills, school activities and training on one page.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/resume.pdf" download="Jake-Alfie-Gabane-Resume.pdf" className="btn btn-main"><Download size={18} />Download resume</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn neu"><Eye size={18} />View resume</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
