import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "Cloud & Infrastructure",
    skills: [
      "Google Cloud Platform (Compute Engine, BigQuery)",
      "AWS (IAM, EC2, S3)",
      "Docker",
      "Kubernetes",
      "Linux",
      "Virtualization",
      "Containers",
    ],
  },
  {
    name: "Databases",
    skills: [
      "SQL (MySQL, PostgreSQL)",
      "NoSQL (MongoDB)",
      "Graph DB (Neo4j)",
    ],
  },
  {
    name: "Data Science & ML",
    skills: [
      "ETL",
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "PySpark",
      "Hadoop",
      "Deep Learning",
    ],
  },
  {
    name: "IoT & Engineering",
    skills: ["IoT (Arduino, ESP32)", "REST APIs", "Git"],
  },
];

const languages = [
  { lang: "Arabic", level: "Native" },
  { lang: "English", level: "Good" },
  { lang: "French", level: "Good" },
];

export const AboutMe = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white border-b border-[#2C2C2C]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#853953] block mb-3">
              02 / About &amp; Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#2C2C2C] tracking-[-0.02em] leading-tight mb-6">
              Bridging{" "}
              <span className="font-serif-display italic font-normal text-[#853953] text-[1.12em]">
                field hardware
              </span>
              , cloud pipelines, and applied AI.
            </h2>

            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2C2C2C]/85">
              <p>
                I&apos;m <strong>Chahrazed Boutebbakh</strong>, a Data Science &amp;
                AI Engineering graduate with hands-on experience across cloud
                infrastructure (GCP, AWS), containerized deployments (Docker,
                Kubernetes), database administration (SQL, NoSQL, Graph DB), and
                IoT systems (Arduino, ESP32).
              </p>
              <p>
                Experienced in building end-to-end data pipelines from raw
                sensor and imagery data through cloud processing to structured,
                analysis-ready output—including a precision-agriculture platform
                that reached <strong>94.8% classification accuracy</strong>.
              </p>
            </div>

            {/* Verified CV Figures */}
            <div className="grid grid-cols-2 gap-6 py-7 my-7 border-y border-[#2C2C2C]/15">
              <div>
                <span className="font-serif-display text-4xl sm:text-5xl text-[#612D53] block leading-none">
                  94.8%
                </span>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959] mt-2 block">
                  PhytoSpectra Accuracy
                </span>
              </div>
              <div>
                <span className="font-serif-display text-4xl sm:text-5xl text-[#612D53] block leading-none">
                  04
                </span>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959] mt-2 block">
                  Engineering Internships
                </span>
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#595959] mb-3">
                Languages
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {languages.map((item) => (
                  <div key={item.lang} className="flex items-baseline gap-2">
                    <span className="font-semibold text-[#2C2C2C]">
                      {item.lang}
                    </span>
                    <span className="font-mono-label text-xs text-[#853953]">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Technical Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 border-t border-[#2C2C2C]/15"
          >
            {skillCategories.map((category, idx) => (
              <div
                key={category.name}
                className="py-6 sm:py-7 border-b border-[#2C2C2C]/15 grid sm:grid-cols-12 gap-4 items-start"
              >
                <div className="sm:col-span-4 flex items-baseline gap-2.5">
                  <span className="font-mono-label text-[11px] text-[#853953]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-[#2C2C2C] uppercase tracking-wider">
                    {category.name}
                  </h3>
                </div>
                <div className="sm:col-span-8 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-[#F3F4F4] border border-[#2C2C2C]/15 text-[#2C2C2C] text-xs font-medium hover:border-[#853953] hover:text-[#853953] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
