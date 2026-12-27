import Image from "next/image";
import { Award } from "lucide-react";
import { certificates } from "@/data/site";
import Tilt from "./Tilt";
import Reveal from "./Reveal";

export default function Credentials() {
  return (
    <>
      <section id="certificates" className="wrap">
        <h2>Certificates</h2>
        {certificates.length === 0 && <p className="neu-in rounded-2xl p-6 text-slate-400">Certificates will be added soon.</p>}
        <div className="grid gap-5 md:grid-cols-2">
          {certificates.map((c) => (
            <Reveal key={c.title}><Tilt><div className="neu h-full space-y-3 rounded-2xl p-3 sm:p-5">
              {c.file ? (
                <a href={c.file} target="_blank" rel="noreferrer" aria-label={`Open full image: ${c.title}`} className="neu-in relative block aspect-[7/5] overflow-hidden rounded-xl p-2">
                  <Image src={c.file} alt={c.title} fill sizes="(max-width: 768px) 100vw, 33rem" className="object-contain p-2 transition-transform duration-300 hover:scale-105" />
                </a>
              ) : <Award className="text-caramel" size={32} />}
              <h3 className="font-display text-lg font-semibold">{c.title}</h3>
              <p className="text-slate-400">{c.issuer}</p>
              <p className="text-caramel text-sm">{c.date}</p>
              {c.file && <a href={c.file} target="_blank" rel="noreferrer" className="btn neu">View certificate</a>}
            </div></Tilt></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
