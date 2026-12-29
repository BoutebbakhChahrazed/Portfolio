import { useState } from "react";
import { motion } from "framer-motion";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const recipientEmail = "boutebbakhchahra@gmail.com";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    setSubmitStatus("success");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <footer
      id="contact"
      className="pt-20 sm:pt-28 pb-12 bg-[#F3F4F4] border-t border-[#2C2C2C]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Closing Editorial Spread */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[#2C2C2C]/15 items-start">
          {/* Left Column: Invitation & Direct Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#853953] block mb-3">
              05 / Contact
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#2C2C2C] tracking-[-0.02em] leading-[1.08] mb-5">
              Let&apos;s build something{" "}
              <span className="font-serif-display italic font-normal text-[#853953] text-[1.12em]">
                considered.
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#595959] mb-10 max-w-md">
              Available for Data Science, Machine Learning, Cloud/Data
              Engineering, and AI roles—remote or relocation.
            </p>

            {/* Direct Contact Ledger */}
            <dl className="divide-y divide-[#2C2C2C]/15 border-y border-[#2C2C2C]/15 text-sm">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959]">
                  Email
                </dt>
                <dd>
                  <a
                    href="mailto:boutebbakhchahra@gmail.com"
                    className="font-medium text-[#2C2C2C] hover:text-[#853953] transition-colors break-all"
                  >
                    boutebbakhchahra@gmail.com
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959]">
                  Phone
                </dt>
                <dd>
                  <a
                    href="tel:+213557716345"
                    className="font-medium text-[#2C2C2C] hover:text-[#853953] transition-colors"
                  >
                    +213 557 71 63 45
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959]">
                  GitHub
                </dt>
                <dd>
                  <a
                    href="https://github.com/BoutebbakhChahrazed"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#2C2C2C] hover:text-[#853953] transition-colors"
                  >
                    github.com/BoutebbakhChahrazed ↗
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[#595959]">
                  Location
                </dt>
                <dd className="font-medium text-[#2C2C2C]">
                  Constantine, Algeria
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Tactile Underline Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 bg-white p-7 sm:p-10 border border-[#2C2C2C]/15"
          >
            <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#612D53] mb-6">
              Send a Direct Inquiry
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-[11px] uppercase tracking-wider text-[#2C2C2C] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-0 py-2.5 bg-transparent border-b text-sm text-[#2C2C2C] placeholder:text-[#595959]/50 focus:outline-none transition-colors ${
                      errors.name
                        ? "border-[#853953]"
                        : "border-[#2C2C2C]/25 focus:border-[#853953]"
                    }`}
                    placeholder="Alex Smith"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#853953] font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-label text-[11px] uppercase tracking-wider text-[#2C2C2C] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-0 py-2.5 bg-transparent border-b text-sm text-[#2C2C2C] placeholder:text-[#595959]/50 focus:outline-none transition-colors ${
                      errors.email
                        ? "border-[#853953]"
                        : "border-[#2C2C2C]/25 focus:border-[#853953]"
                    }`}
                    placeholder="alex@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#853953] font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-label text-[11px] uppercase tracking-wider text-[#2C2C2C] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-0 py-2.5 bg-transparent border-b text-sm text-[#2C2C2C] placeholder:text-[#595959]/50 focus:outline-none transition-colors resize-y ${
                    errors.message
                      ? "border-[#853953]"
                      : "border-[#2C2C2C]/25 focus:border-[#853953]"
                  }`}
                  placeholder="Tell me about the role, project, or collaboration..."
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#853953] font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#595959]">
                  Opens your email client addressed to{" "}
                  <span className="text-[#2C2C2C] font-medium">
                    boutebbakhchahra@gmail.com
                  </span>
                </p>

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#853953] hover:bg-[#612D53] text-[#F3F4F4] text-xs font-mono-label uppercase tracking-wider font-medium transition-colors cursor-pointer"
                >
                  Send Message →
                </button>
              </div>

              {submitStatus === "success" && (
                <div
                  role="status"
                  className="p-4 bg-[#F3F4F4] border-l-2 border-[#853953] text-xs text-[#2C2C2C]"
                >
                  Your mail client should now be open with your draft. You can
                  also reach me directly at{" "}
                  <strong>boutebbakhchahra@gmail.com</strong>.
                </div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Colophon / Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-label text-[11px] uppercase tracking-wider text-[#595959]">
          <p>© 2026 Chahrazed Boutebbakh — Data Science &amp; AI Engineer</p>
          <p>Constantine, Algeria</p>
        </div>
      </div>
    </footer>
  );
};
