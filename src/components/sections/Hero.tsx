import { motion } from "framer-motion";
import { navisStats } from "../../data/portfolio";
import { Tweet } from "react-tweet";
import { Rocket, GraduationCap, MapPin } from "lucide-react";

function StatCard({ label, value, suffix, color }: { label: string; value: string; suffix: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06, y: -4 }}
      className="bg-white/70 backdrop-blur-md border border-white/80 rounded-2xl px-5 py-4 shadow-lg flex flex-col items-center min-w-[110px]"
      style={{ boxShadow: `0 4px 24px ${color}22` }}
    >
      <span className="text-2xl font-bold" style={{ color }}>
        {value}{suffix}
      </span>
      <span className="text-xs text-gray-500 text-center mt-1 font-medium">{label}</span>
    </motion.div>
  );
}

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-violet-50 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(249,115,22,0.15)_0%,_transparent_60%)] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(139,92,246,0.12)_0%,_transparent_60%)] z-0" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-center lg:text-left">
        
        {/* Left Column: Text & Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start w-full">
          {/* Badge */}
          <FadeUp delay={0.1}>
            <div className="mb-6 flex justify-center lg:justify-start w-full">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 border border-orange-200 text-orange-700 rounded-full text-sm font-semibold shadow-sm">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                Open to Opportunities · Building NavisLabs
              </span>
            </div>
          </FadeUp>

          {/* Name */}
          <FadeUp delay={0.2}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tight leading-none mb-6">
              Abhishek Meena
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-violet-600 bg-clip-text text-transparent">.</span>
            </h1>
          </FadeUp>

          {/* Role Tags */}
          <FadeUp delay={0.3}>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 w-full">
              <span className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-orange-200 rounded-xl text-gray-700 font-semibold text-sm sm:text-base shadow-sm">
                <Rocket size={18} className="text-orange-500" /> Founder @ NavisLabs
              </span>
              <span className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-violet-200 rounded-xl text-gray-700 font-semibold text-sm sm:text-base shadow-sm">
                <GraduationCap size={18} className="text-violet-500" /> NST '27 · AI/ML
              </span>
              <span className="flex items-center gap-2 px-4 py-2.5 bg-white/80 border border-cyan-200 rounded-xl text-gray-700 font-semibold text-sm sm:text-base shadow-sm">
                <MapPin size={18} className="text-cyan-500" /> Bengaluru
              </span>
            </div>
          </FadeUp>

          {/* Tagline */}
          <FadeUp delay={0.4}>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-2xl leading-relaxed mb-10 font-light mx-auto lg:mx-0">
              Building{" "}
              <span className="font-semibold text-orange-500">Navis AI</span> — the Strategic Meta-Layer that{" "}
              <span className="font-semibold text-violet-600">sits in every meeting</span>, reads every email, and asks you the{" "}
              <span className="italic text-gray-800">questions your executive coach would ask</span>.
            </p>
          </FadeUp>

          {/* CTA Buttons */}
          <FadeUp delay={0.5}>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12 w-full">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://n-avis.live"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-2xl font-bold text-base shadow-xl hover:shadow-orange-200 hover:shadow-2xl transition-all flex items-center gap-2"
              >
                <Rocket size={18} /> Try Navis AI
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://github.com/A-cpu-rg"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/80 border border-gray-200 text-gray-700 rounded-2xl font-bold text-base shadow-lg hover:shadow-xl transition-all backdrop-blur-sm flex items-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" />
                </svg>
                GitHub
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.linkedin.com/in/abhishek-528a4b221/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-base shadow-lg hover:shadow-blue-200 hover:shadow-xl transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </motion.a>
            </div>
          </FadeUp>

          {/* Stats */}
          <FadeUp delay={0.6}>
            <div className="w-full">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4 flex justify-center lg:justify-start">Navis AI Live Traction</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                {navisStats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Right Column: Video Embed (Twitter) */}
        <div className="lg:col-span-5 w-full mt-10 lg:mt-0 flex justify-center lg:justify-end">
          <FadeUp delay={0.55}>
            {/* The tweet container is perfectly sized for desktop to look like a clean media panel */}
            <div className="w-full max-w-sm sm:max-w-md bg-white/50 backdrop-blur-md rounded-[2.5rem] p-1.5 shadow-[0_20px_50px_-12px_rgba(249,115,22,0.25)] border border-white/60 hover:shadow-[0_20px_60px_-12px_rgba(249,115,22,0.4)] transition-all duration-500">
              <div className="bg-white rounded-[2.2rem] overflow-hidden pointer-events-auto flex items-center justify-center w-full">
                <Tweet id="2040728050820899022" />
              </div>
            </div>
          </FadeUp>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border-2 border-gray-300 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-gray-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
