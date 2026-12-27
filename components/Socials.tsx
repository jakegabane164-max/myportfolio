import { Github, Linkedin, Facebook, Instagram } from "lucide-react";
import { site } from "@/data/site";

const items = [["GitHub", site.socials.github, Github], ["LinkedIn", site.socials.linkedin, Linkedin], ["Facebook", site.socials.facebook, Facebook], ["Instagram", site.socials.instagram, Instagram]] as const;

export default function Socials() {
  return (
    <div className="flex justify-center gap-3 sm:justify-start">
      {items.map(([label, url, Icon]) => url && (
        <a key={label} href={url} aria-label={label} target="_blank" rel="noreferrer" className="neu rounded-lg p-3 hover:text-caramel"><Icon size={20} /></a>
      ))}
    </div>
  );
}
