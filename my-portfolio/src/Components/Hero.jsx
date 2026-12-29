import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export const Hero = () => {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial typography shift as the user scrolls
  const italicShift = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 48]
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#F3F4F4] border-b border-[#2C2C2C]/15 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Top Editorial Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[#2C2C2C]/15 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#595959]">
          <div className="flex items-center gap-3">
            <span className="text-[#853953] font-medium">Folio / 2026</span>
            <span aria-hidden="true">—</span>
            <span>Data Science &amp; AI Engineer</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#853953]" aria-hidden="true" />
            <span>Constantine, Algeria • Open to Remote &amp; Global Roles</span>
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Spread */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary Display Statement (Cols 1-8) */}
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-6xl lg:text-[4.6rem] xl:text-[5.25rem] font-semibold text-[#2C2C2C] tracking-[-0.03em] leading-[1.03]"
            >
              Engineering{" "}
              <motion.span
                style={{ x: italicShift }}
                className="inline-block font-serif-display italic font-normal text-[#853953] text-[1.12em] pr-2"
              >
                intelligent
              </motion.span>
              <br className="hidden sm:block" />
              data pipelines from
              <br />
              raw sensors to cloud.
            </motion.h1>
          </div>

          {/* Right-Hand Specimen Card (Cols 9-12) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 bg-[#612D53] text-[#F3F4F4] p-7 sm:p-8 flex flex-col justify-between gap-6 border border-[#2C2C2C]/15"
          >
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#F3F4F4]/70 mb-3">
                Profile Summary
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#F3F4F4]/95">
                Data Science &amp; AI Engineering graduate with hands-on experience
                across cloud infrastructure (GCP, AWS), containerized deployments
                (Docker, Kubernetes), databases (SQL, NoSQL, Neo4j), and IoT
                systems (Arduino, ESP32).
              </p>
            </div>

            <div className="pt-5 border-t border-[#F3F4F4]/20 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="w-full py-2.5 px-4 bg-[#F3F4F4] text-[#2C2C2C] hover:bg-white text-xs font-mono-label uppercase tracking-wider font-medium flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <span aria-hidden="true">↓</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="py-2 px-3 border border-[#F3F4F4]/40 text-[#F3F4F4] hover:bg-[#853953] hover:border-[#853953] text-xs font-mono-label uppercase tracking-wider transition-colors cursor-pointer text-center"
                >
                  Contact
                </button>
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download="Chahrazed_Boutebbakh_CV.pdf"
                  className="py-2 px-3 border border-[#F3F4F4]/40 text-[#F3F4F4] hover:bg-[#853953] hover:border-[#853953] text-xs font-mono-label uppercase tracking-wider transition-colors text-center"
                >
                  CV (PDF) ↗
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Index Strip */}
        <div className="mt-14 sm:mt-20 pt-6 border-t border-[#2C2C2C]/15 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#595959] mb-1">
              Core Focus
            </span>
            <span className="font-medium text-[#2C2C2C]">
              ML, RAG &amp; End-to-End Pipelines
            </span>
          </div>
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#595959] mb-1">
              Infrastructure
            </span>
            <span className="font-medium text-[#2C2C2C]">
              GCP, AWS, Docker &amp; Kubernetes
            </span>
          </div>
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#595959] mb-1">
              Edge &amp; IoT
            </span>
            <span className="font-medium text-[#2C2C2C]">
              Arduino Portenta &amp; ESP32
            </span>
          </div>
          <div>
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#595959] mb-1">
              Academic
            </span>
            <span className="font-medium text-[#2C2C2C]">
              M.Sc. Data Science &amp; AI
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
