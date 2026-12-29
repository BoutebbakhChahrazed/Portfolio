import NavBar from "../Components/NavBar";
import { Hero } from "../Components/Hero";
import { AboutMe } from "../Components/AboutMe";
import { Projects } from "../Components/Projects";
import { Experience } from "../Components/Experience";
import { Education } from "../Components/EducationAndCertifications";
import { Contact } from "../Components/ContactMe";

export const Header = () => {
  return (
    <div className="min-h-screen bg-[#F3F4F4] text-[#2C2C2C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1200] focus:px-4 focus:py-2 focus:bg-[#612D53] focus:text-[#F3F4F4] focus:text-xs focus:font-mono-label focus:tracking-wider"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="main-content">
        <Hero />
        <Projects />
        <AboutMe />
        <Experience />
        <Education />
        <Contact />
      </main>
    </div>
  );
};
