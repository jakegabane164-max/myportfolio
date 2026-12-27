import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} Portfolio`, short_name: site.initials, start_url: "/", display: "standalone",
    background_color: "#2a1e19", theme_color: "#2a1e19",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
