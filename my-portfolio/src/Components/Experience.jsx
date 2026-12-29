import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    role: "AI & IoT Intern",
    company: "CRBt (Centre de Recherche en Biotechnologie)",
    location: "Constantine, Algeria",
    period: "May – June 2026",
    domain: "IoT & Precision Agriculture",
    description: [
      "Installed and configured an Arduino Portenta IoT device, including network setup and sensor SDK integration, for real-time soil-moisture monitoring.",
      "Built and maintained an automated data pipeline transforming raw sensor readings into structured irrigation decisions, reducing manual monitoring needs.",
    ],
    skills: ["Arduino Portenta", "IoT Systems", "Sensor SDK", "Data Pipelines", "Automation"],
  },
  {
    id: 2,
    role: "Data Science Intern",
    company: "Algérie Télécom",
    location: "Constantine, Algeria",
    period: "March – April 2026",
    domain: "Computer Vision & Transformers",
    description: [
      "Evaluated and documented computer vision and Transformer-based architectures for internal data science use cases, supporting the team's technical decision-making.",
    ],
    skills: ["Computer Vision", "Transformers", "Model Benchmarking", "Python"],
  },
  {
    id: 3,
    role: "Data Science Intern",
    company: "Prodigy InfoTech",
    location: "Remote",
    period: "Oct – Nov 2025",
    domain: "Predictive Analytics & ETL",
    description: [
      "Delivered 5 end-to-end data projects spanning data cleaning, mapping, and quality control across multiple structured and unstructured sources, including population analysis, sentiment analysis, and traffic-pattern prediction.",
    ],
    skills: ["Data Cleaning", "Sentiment Analysis", "Traffic Prediction", "Pandas", "scikit-learn"],
  },
  {
    id: 4,
    role: "Gen AI & Frontend Development Intern",
    company: "Thynk Tech DZ",
    location: "Algiers, Algeria",
    period: "March – Oct 2025",
    domain: "RAG, Graph DB & React",
    description: [
      "Designed and deployed a RAG-based system integrating a Neo4j graph database with a REST API layer, and built the accompanying React frontend to support stakeholder-facing data queries.",
    ],
    skills: ["RAG", "Neo4j Graph DB", "REST API", "React", "Gen AI"],
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#F3F4F4]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[#2C2C2C]/15">
          <div>
            <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#853953] block mb-3">
              03 / Experience Ledger
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#2C2C2C] tracking-[-0.02em] leading-tight">
              Field &amp;{" "}
              <span className="font-serif-display italic font-normal text-[#612D53] text-[1.1em]">
                industry
              </span>{" "}
              chronology.
            </h2>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Chahrazed_Boutebbakh_CV.pdf"
            className="px-5 py-2.5 bg-[#2C2C2C] text-[#F3F4F4] hover:bg-[#853953] text-xs font-mono-label uppercase tracking-wider transition-colors"
          >
            Download Full Resume (PDF) ↗
          </a>
        </div>

        {/* Chronological Ledger Rows */}
        <div className="divide-y divide-[#2C2C2C]/15 border-b border-[#2C2C2C]/15">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.15 }}
              className="py-8 sm:py-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-start border-l-2 border-transparent hover:border-[#853953] pl-0 hover:pl-4 transition-all duration-200"
            >
              {/* Period & Location */}
              <div className="lg:col-span-3 space-y-1.5">
                <p className="font-mono-label text-xs font-medium text-[#853953]">
                  {exp.period}
                </p>
                <p className="text-xs text-[#595959]">{exp.location}</p>
                <span className="inline-block pt-1 font-mono-label text-[10px] uppercase tracking-wider text-[#2C2C2C]/70">
                  {exp.domain}
                </span>
              </div>

              {/* Role, Company & Description */}
              <div className="lg:col-span-6">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#2C2C2C] tracking-tight">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[#612D53] mt-0.5 mb-4">
                  {exp.company}
                </p>
                <ul className="space-y-2 text-sm leading-relaxed text-[#2C2C2C]/85">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#853953] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Applied */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-white border border-[#2C2C2C]/15 text-[#2C2C2C] font-mono-label text-[11px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
