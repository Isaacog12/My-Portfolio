import SiteHeader from "@/components/Portfolio/SiteHeader";
import Hero from "@/components/Portfolio/Hero";
import Projects from "@/components/Portfolio/Projects";
import Skills from "@/components/Portfolio/Skills";
import Contact from "@/components/Portfolio/Contact";
import SiteFooter from "@/components/Portfolio/SiteFooter";

const Index = () => (
  <div className="min-h-dvh bg-background">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-accent-foreground"
    >
      Skip to content
    </a>

    <SiteHeader />

    <main id="main">
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </main>

    <SiteFooter />
  </div>
);

export default Index;
