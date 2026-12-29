import { motion } from "framer-motion";

const certifications = [
  {
    id: 1,
    num: "01",
    title: "Google Cloud Compute Basics",
    issuer: "Google Cloud",
    focus: "Cloud Infrastructure",
    url: "https://www.credly.com/badges/2d0f07c3-bb4d-4460-bb3e-c0453f6d213f/public_url",
  },
  {
    id: 2,
    num: "02",
    title: "Kubernetes in Google Cloud",
    issuer: "Google Cloud",
    focus: "Container Orchestration",
    url: "https://www.skills.google/public_profiles/966a252c-3ab2-452e-9162-77b56f755e85/badges/20619918",
  },
  {
    id: 3,
    num: "03",
    title: "Build a Data Warehouse with BigQuery",
    issuer: "Google Cloud",
    focus: "Data Warehousing",
    url: "https://www.skills.google/public_profiles/966a252c-3ab2-452e-9162-77b56f755e85/badges/20652500",
  },
];

export const Education = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 bg-[#612D53] text-[#F3F4F4]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F3F4F4]/20 mb-12">
          <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#F3F4F4]/75 block mb-3">
            04 / Education &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-tight">
            Academic{" "}
            <span className="font-serif-display italic font-normal text-[#F3F4F4] text-[1.1em]">
              foundation
            </span>{" "}
            &amp; cloud certifications.
          </h2>
        </div>

        {/* Academic Degree Block */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-12 gap-8 pb-14 mb-14 border-b border-[#F3F4F4]/20 items-baseline"
        >
          <div className="lg:col-span-4">
            <span className="font-mono-label text-xs uppercase tracking-wider text-[#F3F4F4]/75 block mb-1">
              Sep 2021 – June 2026
            </span>
            <p className="text-sm text-[#F3F4F4]/80">Constantine, Algeria</p>
          </div>

          <div className="lg:col-span-8">
            <h3 className="font-serif-display text-3xl sm:text-4xl text-[#F3F4F4] mb-2">
              Master&apos;s Degree in Data Science &amp; AI
            </h3>
            <p className="text-base font-medium text-[#F3F4F4]/90 mb-4">
              University Constantine 2
            </p>
            <p className="text-sm leading-relaxed text-[#F3F4F4]/80 max-w-2xl">
              Graduate engineering curriculum spanning statistical machine
              learning, deep learning, computer vision, natural language
              processing, distributed big data systems (PySpark, Hadoop), cloud
              computing, and embedded IoT pipelines.
            </p>
          </div>
        </motion.div>

        {/* Google Cloud Certificates */}
        <div>
          <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#F3F4F4]/75 mb-6">
            Certificates — Google Cloud
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <motion.a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                viewport={{ once: true, amount: 0.2 }}
                className="group p-6 sm:p-7 border border-[#F3F4F4]/20 bg-[#2C2C2C]/35 hover:bg-[#2C2C2C]/70 hover:border-[#F3F4F4]/45 transition-colors flex flex-col justify-between gap-6 no-underline"
              >
                <div className="flex items-center justify-between font-mono-label text-[11px] uppercase tracking-wider text-[#F3F4F4]/70">
                  <span>{cert.num}</span>
                  <span>{cert.focus}</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[#F3F4F4] leading-snug mb-2 group-hover:underline decoration-[#F3F4F4]/60 underline-offset-4">
                    {cert.title}
                  </h4>
                  <div className="flex items-center justify-between font-mono-label text-xs text-[#F3F4F4]/75">
                    <span>{cert.issuer}</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      Credential ↗
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
