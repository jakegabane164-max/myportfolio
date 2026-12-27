import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Network from "@/components/Network";
import Education from "@/components/Education";
import Providers from "@/components/Providers";
import Resume from "@/components/Resume";
import Credentials from "@/components/Credentials";

export default function Page() {
  return (
    <Providers>
      <Network />
      <Navbar />
      <main><Hero /><About /><Education /><Credentials /><Resume /><Projects /><Contact /></main>
    </Providers>
  );
}
