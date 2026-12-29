import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { num: "01", label: "Work", id: "projects" },
  { num: "02", label: "About", id: "about" },
  { num: "03", label: "Experience", id: "experience" },
  { num: "04", label: "Education", id: "education" },
  { num: "05", label: "Contact", id: "contact" },
];

function ResponsiveAppBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    const heroElement = document.getElementById("home");
    if (heroElement) {
      heroElement.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#F3F4F4]/90 backdrop-blur-md border-b border-[#2C2C2C]/15">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Editorial Brand Mark */}
        <a
          href="#home"
          onClick={scrollToTop}
          className="group flex items-center gap-3 text-[#2C2C2C] no-underline shrink-0"
        >
          <span
            className="w-2.5 h-2.5 bg-[#853953] transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span className="font-semibold text-sm tracking-[0.14em] uppercase">
            Chahrazed Boutebbakh
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative py-1 text-xs tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  active
                    ? "text-[#853953] font-semibold"
                    : "text-[#2C2C2C]/75 hover:text-[#2C2C2C] font-medium"
                }`}
              >
                <span className="font-mono-label text-[10px] text-[#853953]/70 mr-1.5">
                  {item.num}
                </span>
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-rule"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#853953]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Chahrazed_Boutebbakh_CV.pdf"
            className="ml-2 px-4 py-1.5 border border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#612D53] hover:border-[#612D53] hover:text-[#F3F4F4] text-xs font-mono-label uppercase tracking-wider transition-colors duration-200"
          >
            CV ↗
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden px-3 py-1.5 border border-[#2C2C2C]/30 text-xs font-mono-label uppercase tracking-wider text-[#2C2C2C] hover:border-[#853953] cursor-pointer"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-[#2C2C2C]/15 bg-[#F3F4F4]"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-baseline justify-between py-2 border-b border-[#2C2C2C]/10 text-left cursor-pointer ${
                      active ? "text-[#853953] font-semibold" : "text-[#2C2C2C]"
                    }`}
                  >
                    <span className="text-base font-medium">{item.label}</span>
                    <span className="font-mono-label text-xs text-[#853953]">
                      {item.num}
                    </span>
                  </button>
                );
              })}
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Chahrazed_Boutebbakh_CV.pdf"
                className="mt-2 inline-flex items-center justify-center px-4 py-2.5 bg-[#612D53] text-[#F3F4F4] text-xs font-mono-label uppercase tracking-wider"
              >
                Download CV (PDF) ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default ResponsiveAppBar;
