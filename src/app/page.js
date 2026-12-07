import About from "@/components/about";
import ContactForm from "@/components/contact-form";
import Experience from "@/components/experience";
import Hero from "@/components/hero";
import PageTransition from "@/components/page-transition";
import ProjectCarousel from "@/components/project-carousel";
import Skills from "@/components/skills";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectCarousel projects={projects} />
        <Experience />
        <ContactForm />
      </main>
    </PageTransition>
  );
}
