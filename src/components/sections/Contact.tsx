import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const contactLinks = [
  {
    label: "Email",
    value: "Abhishek Meena",
    href: "mailto:Abhishek Meena.m23csai@nst.rishihood.edu.in",
    icon: "✉️",
    color: "#f97316",
    bg: "#fff7ed",
    border: "#fed7aa",
  },
  {
    label: "LinkedIn",
    value: "in/Abhishek Meena-528a4b221",
    href: "https://www.linkedin.com/in/abhishek-528a4b221/",
    icon: "💼",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  {
    label: "GitHub",
    value: "A-cpu-rg",
    href: "https://github.com/A-cpu-rg",
    icon: "⚡",
    color: "#1f2937",
    bg: "#f9fafb",
    border: "#e5e7eb",
  },
  {
    label: "Twitter / X",
    value: "@Abhishek",
    href: "https://x.com/AbhishekBa67565",
    icon: "🐦",
    color: "#1da1f2",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  {
    label: "Navis AI",
    value: "n-avis.live",
    href: "https://n-avis.live",
    icon: "🚀",
    color: "#7c3aed",
    bg: "#f5f3ff",
    border: "#ddd6fe",
  },
  {
    label: "YouTube",
    value: "@Abhishek Meenanst",
    href: "https://www.youtube.com/@Abhishek Meenanst/videos",
    icon: "▶️",
    color: "#ef4444",
    bg: "#fff1f2",
    border: "#fecdd3",
  },
];

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-orange-50" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-200/20 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-pink-100 text-pink-600 rounded-full text-sm font-semibold mb-4">
            Let's Connect
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Let's Build
            <span className="bg-gradient-to-r from-orange-400 to-violet-600 bg-clip-text text-transparent"> Something Great</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            I'm always open to collaborations, internships, investments in Navis AI, or just a great conversation about building in AI.
          </p>
        </motion.div>

        {/* Big CTA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-orange-400 to-violet-600 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="relative z-10">
            <div className="text-5xl mb-4">👋</div>
            <h3 className="text-2xl md:text-3xl font-black mb-3">Open to Opportunities</h3>
            <p className="text-white/80 mb-6 text-sm leading-relaxed max-w-xl mx-auto">
              Internships, full-time roles, collaborations, angel investment in Navis AI, 
              or just a coffee chat about AI, startups, or systems programming.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:Abhishek Meena.m23csai@nst.rishihood.edu.in"
                className="px-6 py-3 bg-white text-orange-500 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all text-sm"
              >
                ✉️ Send Email
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="https://n-avis.live"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/20 border border-white/30 text-white rounded-xl font-bold hover:bg-white/30 transition-all text-sm backdrop-blur-sm"
              >
                🚀 Try Navis AI
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="p-5 rounded-2xl border flex flex-col gap-2 hover:shadow-lg transition-all cursor-pointer"
              style={{ backgroundColor: link.bg, borderColor: link.border }}
            >
              <span className="text-2xl">{link.icon}</span>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{link.label}</p>
                <p className="text-sm font-bold truncate" style={{ color: link.color }}>
                  {link.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-16 text-gray-400 text-sm"
        >
          <p> Bengaluru, India ·</p>
          <p className="mt-1">
            <span className="text-orange-500 font-semibold">Abhishek Meena</span> · NST '27 · Founder @ NavisLabs
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
