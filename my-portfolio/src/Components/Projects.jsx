import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    num: "01",
    title: "PhytoSpectra",
    subtitle: "Precision Agriculture & Crop-Stress Classification",
    metric: "94.8% Detection Accuracy",
    pipeline: "Drone Multispectral Imagery → ESP32 IoT → Cloud Processing → Crop-Stress Classification",
    description:
      "Built a full data pipeline from drone multispectral imagery through cloud processing to automated crop-stress classification. Integrated ESP32 IoT to transmit drone-captured imagery to the cloud for processing.",
    tags: ["ESP32 IoT", "Computer Vision", "Cloud Processing", "Data Pipeline", "Python"],
    category: "AI/ML",
    codeUrl: "https://github.com/BoutebbakhChahrazed/Phytospectra",
  },
  {
    id: 2,
    num: "02",
    title: "Ussraty",
    subtitle: "AI Legal Assistant with RAG & Graph Database",
    metric: "Graph-Native RAG",
    pipeline: "Legal Articles → CSV & Neo4j Graph → LangChain RAG → Grounded Legal Queries",
    description:
      "AI legal assistant built on Retrieval-Augmented Generation (RAG), LangChain, and a Neo4j graph database. Collected and structured legal articles into CSV and graph-native formats for grounded legal queries.",
    tags: ["RAG", "LangChain", "Neo4j Graph DB", "Python"],
    category: "Gen AI",
    codeUrl: "https://github.com/BoutebbakhChahrazed/Ussrati",
  },
  {
    id: 3,
    num: "03",
    title: "Raqib AI",
    subtitle: "Arabic NLP Hate-Speech Detection Tool",
    metric: "Fine-Tuned AraBERT / DziriBERT",
    pipeline: "Tweepy / Apify / YouTube APIs → Multi-Source Corpus → AraBERT & DziriBERT Fine-Tuning",
    description:
      "NLP hate-speech detection tool fine-tuning AraBERT and DziriBERT on multi-source Arabic and dialectal data collected via Tweepy, Apify, and YouTube APIs.",
    tags: ["NLP", "AraBERT", "DziriBERT", "PyTorch", "APIs", "Python"],
    category: "AI/ML",
    codeUrl: "https://github.com/BoutebbakhChahrazed/raqib.ai",
  },
  {
    id: 4,
    num: "04",
    title: "Big Data with PySpark",
    subtitle: "Distributed Large-Scale Data Processing",
    metric: "Distributed ETL",
    pipeline: "Raw Large-Scale Datasets → PySpark Transformations & Actions → Cleaned Output",
    description:
      "Applied PySpark transformations and actions to process and clean large-scale datasets with distributed computing efficiency.",
    tags: ["PySpark", "Big Data", "Distributed Computing", "ETL", "Hadoop"],
    category: "Data Science",
    codeUrl: "https://github.com/BoutebbakhChahrazed/bigData",
  },
];

const filters = ["All", "AI/ML", "Gen AI", "Data Science"];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(projects[0].id);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0];

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    const nextList =
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#F3F4F4] border-b border-[#2C2C2C]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#2C2C2C]/15">
          <div className="lg:col-span-7">
            <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#853953] block mb-3">
              01 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#2C2C2C] tracking-[-0.02em] leading-tight">
              Systems built for{" "}
              <span className="font-serif-display italic font-normal text-[#612D53] text-[1.1em]">
                precision
              </span>{" "}
              and scale.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(filter)}
                  className={`relative px-4 py-2 text-xs font-mono-label uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "text-[#F3F4F4]"
                      : "text-[#2C2C2C]/75 hover:text-[#2C2C2C] border border-[#2C2C2C]/20"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-bg"
                      className="absolute inset-0 bg-[#853953] -z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Composition: Index (Left) + Specimen Preview (Right) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* Left: Numbered Editorial Index */}
          <div className="lg:col-span-7 divide-y divide-[#2C2C2C]/15 border-b border-[#2C2C2C]/15">
            {filteredProjects.map((project) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setSelectedId(project.id)}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left py-6 sm:py-7 px-3 sm:px-4 transition-colors duration-200 cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected
                        ? "bg-white/80"
                        : "hover:bg-white/40"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono-label text-xs transition-colors ${
                          isSelected ? "text-[#853953] font-semibold" : "text-[#595959]"
                        }`}
                      >
                        {project.num}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3
                            className={`text-2xl sm:text-3xl font-semibold tracking-tight transition-transform duration-200 ${
                              isSelected
                                ? "text-[#612D53] translate-x-1"
                                : "text-[#2C2C2C] group-hover:translate-x-1"
                            }`}
                          >
                            {project.title}
                          </h3>
                          <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#853953]">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-sm text-[#595959] mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-3 pt-1">
                      <span className="hidden sm:inline-block font-mono-label text-[11px] px-2.5 py-1 border border-[#2C2C2C]/20 text-[#2C2C2C]">
                        {project.metric}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-base transition-transform duration-200 ${
                          isSelected
                            ? "text-[#853953] translate-x-1"
                            : "text-[#595959] group-hover:translate-x-1"
                        }`}
                      >
                        →
                      </span>
                    </div>
                  </button>

                  {/* Mobile-only inline expanded details */}
                  <div className="lg:hidden">
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden bg-[#2C2C2C] text-[#F3F4F4] px-5 py-6"
                        >
                          <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#F3F4F4]/70 mb-2">
                            {project.metric}
                          </p>
                          <p className="text-sm leading-relaxed text-[#F3F4F4]/90 mb-4">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[11px] font-mono-label border border-[#F3F4F4]/25 text-[#F3F4F4]/90"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#853953] text-[#F3F4F4] text-xs font-mono-label uppercase tracking-wider"
                          >
                            View on GitHub ↗
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}

            {/* Repository Footer Row */}
            <div className="pt-8 pb-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#595959]">
                All project repositories are hosted on GitHub.
              </span>
              <a
                href="https://github.com/BoutebbakhChahrazed"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label text-xs uppercase tracking-wider text-[#853953] hover:text-[#612D53] border-b border-[#853953] pb-0.5 transition-colors"
              >
                github.com/BoutebbakhChahrazed ↗
              </a>
            </div>
          </div>

          {/* Right: Sticky Desktop Specimen Preview Panel */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.article
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="bg-[#2C2C2C] text-[#F3F4F4] p-8 xl:p-10 border border-[#2C2C2C]"
                >
                  <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F3F4F4]/15">
                    <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#F3F4F4]/70">
                      Specimen {activeProject.num} — {activeProject.category}
                    </span>
                    <span className="font-mono-label text-xs px-2.5 py-1 bg-[#853953] text-[#F3F4F4]">
                      {activeProject.metric}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-4xl text-[#F3F4F4] mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-[#F3F4F4]/75 mb-6">
                    {activeProject.subtitle}
                  </p>

                  {/* Pipeline Flow */}
                  <div className="p-4 bg-[#612D53]/45 border border-[#F3F4F4]/15 mb-6">
                    <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#F3F4F4]/65 mb-1.5">
                      Architecture Flow
                    </span>
                    <p className="font-mono-label text-xs leading-relaxed text-[#F3F4F4]/95">
                      {activeProject.pipeline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#F3F4F4]/90 mb-7">
                    {activeProject.description}
                  </p>

                  <div className="mb-8">
                    <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[#F3F4F4]/65 mb-2.5">
                      Stack &amp; Tooling
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 font-mono-label text-[11px] border border-[#F3F4F4]/25 text-[#F3F4F4]/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={activeProject.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 bg-[#F3F4F4] text-[#2C2C2C] hover:bg-[#853953] hover:text-[#F3F4F4] text-xs font-mono-label uppercase tracking-wider font-medium flex items-center justify-between transition-colors duration-200"
                  >
                    <span>Inspect Repository on GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
